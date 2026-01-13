import os
import json
import hmac
import hashlib
from flask import Blueprint, request, jsonify, g
from flask_smorest import Api
from flask.views import MethodView
from src.utils.auth import verify_supabase_token
from src.utils.rate_limiter import limiter, RATE_LIMITS
from src.utils.subscription import upgrade_to_paid, get_user_subscription_status
from dodopayments import DodoPayments
import traceback
import logging

# Configure logging
logger = logging.getLogger(__name__)

# Create blueprint
payments_blp = Blueprint('payments', __name__, url_prefix='/payments')

# Initialize DodoPayments client
def get_dodo_client():
    # DodoPayments automatically uses DODO_PAYMENTS_API_KEY environment variable
    return DodoPayments(environment='live_mode')

@payments_blp.route('/create-payment-link', methods=['POST'])
@verify_supabase_token
@limiter.limit(RATE_LIMITS['POST_CREATE_PAYMENT_LINK'])
def create_payment_link():
    """Create a payment link for subscription upgrade"""
    try:
        user_id = g.current_user['id']
        user_email = g.current_user.get('email', '')
        
        logger.info(f"Creating payment link for user {user_id}")
        
        # Check if user already has paid subscription
        subscription_status = get_user_subscription_status(user_id)
        if subscription_status.get('is_paid', False):
            return jsonify({
                'error': 'User already has an active subscription'
            }), 400
        
        # Get DodoPayments client
        client = get_dodo_client()
        
        # Get product ID from environment
        product_id = os.getenv('DODO_PAYMENTS_PRODUCT_ID')
        if not product_id:
            return jsonify({'error': 'Product ID not configured'}), 500
        
        # Create checkout session data
        payment_data = {
            'product_cart': [
                {
                    'product_id': product_id,
                    'quantity': 1
                }
            ],
            'customer': {
                'email': user_email,
                'name': g.current_user.get('user_metadata', {}).get('full_name', '')
            },
            'return_url': f"{request.host_url.rstrip('/')}/billing?payment=success",
            'metadata': {
                'user_id': user_id,
                'subscription_type': 'premium_monthly'
            }
        }
        
        # Create checkout session using DodoPayments
        checkout_session = client.checkout_sessions.create(**payment_data)
        
        logger.info(f"Payment link created successfully for user {user_id}")
        
        return jsonify({
            'success': True,
            'payment_url': checkout_session.checkout_url,
            'payment_id': checkout_session.session_id
        })
        
    except Exception as e:
        logger.error(f"Error creating payment link: {e}")
        logger.error(traceback.format_exc())
        return jsonify({'error': 'Failed to create payment link'}), 500

@payments_blp.route('/webhook', methods=['POST'])
def payment_webhook():
    """Handle payment webhook from DodoPayments"""
    try:
        # Get webhook secret
        webhook_secret = os.getenv('DODO_PAYMENTS_WEBHOOK_SECRET')
        if not webhook_secret:
            logger.error("Webhook secret not configured")
            return jsonify({'error': 'Webhook not configured'}), 500
        
        # Get the raw request body
        payload = request.get_data()
        
        # Get the signature from headers
        signature = request.headers.get('Dodo-Signature')
        if not signature:
            logger.error("No signature found in webhook request")
            return jsonify({'error': 'No signature'}), 400
        
        # Verify webhook signature
        if not _verify_webhook_signature(payload, signature, webhook_secret):
            logger.error("Invalid webhook signature")
            return jsonify({'error': 'Invalid signature'}), 400
        
        # Parse the webhook data
        webhook_data = request.get_json()
        
        # Log webhook event
        logger.info(f"Received webhook: {webhook_data.get('event_type', 'unknown')}")
        
        # Handle different event types
        event_type = webhook_data.get('event_type')
        
        if event_type == 'payment.completed':
            _handle_payment_completed(webhook_data)
        elif event_type == 'payment.failed':
            _handle_payment_failed(webhook_data)
        else:
            logger.info(f"Unhandled webhook event type: {event_type}")
        
        return jsonify({'success': True})
        
    except Exception as e:
        logger.error(f"Error processing webhook: {e}")
        logger.error(traceback.format_exc())
        return jsonify({'error': 'Webhook processing failed'}), 500
    
def _verify_webhook_signature(payload, signature, secret):
    """Verify DodoPayments webhook signature"""
    try:
        # DodoPayments uses HMAC-SHA256 for webhook verification
        expected_signature = hmac.new(
            secret.encode('utf-8'),
            payload,
            hashlib.sha256
        ).hexdigest()
        
        return hmac.compare_digest(signature, expected_signature)
    except Exception as e:
        logger.error(f"Error verifying webhook signature: {e}")
        return False

def _handle_payment_completed(webhook_data):
    """Handle successful payment completion"""
    try:
        from flask import current_app
        from supabase import create_client, Client
        
        payment_data = webhook_data.get('data', {})
        metadata = payment_data.get('metadata', {})
        user_id = metadata.get('user_id')
        payment_id = payment_data.get('id')
        amount = payment_data.get('amount')
        currency = payment_data.get('currency', 'USD')
        
        if not user_id:
            logger.error("No user_id found in payment metadata")
            return
        
        if not payment_id:
            logger.error("No payment_id found in webhook data")
            return
        
        logger.info(f"Processing successful payment {payment_id} for user {user_id}")
        
        # IDEMPOTENCY CHECK: Check if this specific payment was already processed
        try:
            supabase_url = current_app.config['SUPABASE_URL']
            supabase_key = os.getenv('SUPABASE_SERVICE_ROLE_KEY')
            supabase: Client = create_client(supabase_url, supabase_key)
            
            existing_payment = supabase.table('payments_log').select('*').eq('payment_id', payment_id).execute()
            
            if existing_payment.data:
                logger.warning(f"Payment {payment_id} already processed at {existing_payment.data[0].get('processed_at')} - ignoring duplicate webhook")
                return  # Exit immediately - this payment was already handled
            
            # Immediately insert payment record to prevent race conditions
            payment_log = {
                'payment_id': payment_id,
                'user_id': user_id,
                'amount': amount,
                'currency': currency,
                'status': 'processing',
                'metadata': json.dumps(metadata)
            }
            supabase.table('payments_log').insert(payment_log).execute()
            logger.info(f"Marked payment {payment_id} as processing")
            
        except Exception as e:
            logger.error(f"Error checking/inserting payment log: {e}")
            logger.error(traceback.format_exc())
            return  # Fail safely - don't process if we can't ensure idempotency
        
        # Check if user already has paid subscription (secondary check)
        subscription_status = get_user_subscription_status(user_id)
        if subscription_status.get('is_paid', False):
            logger.warning(f"User {user_id} already has paid subscription, skipping upgrade")
            # Update payment log to completed (even though we skipped upgrade)
            supabase.table('payments_log').update({'status': 'completed_already_paid'}).eq('payment_id', payment_id).execute()
            return
        
        # Upgrade user to paid subscription
        result = upgrade_to_paid(user_id)
        
        if result.get('success'):
            logger.info(f"Successfully upgraded user {user_id} to paid subscription")
            # Update payment log to completed
            try:
                supabase.table('payments_log').update({'status': 'completed'}).eq('payment_id', payment_id).execute()
            except Exception as e:
                logger.error(f"Error updating payment log status: {e}")
        else:
            logger.error(f"Failed to upgrade user {user_id}: {result.get('error')}")
            # Update payment log to failed
            try:
                supabase.table('payments_log').update({'status': 'failed'}).eq('payment_id', payment_id).execute()
            except Exception as e:
                logger.error(f"Error updating payment log status: {e}")
            
    except Exception as e:
        logger.error(f"Error handling payment completion: {e}")
        logger.error(traceback.format_exc())

def _handle_payment_failed(webhook_data):
    """Handle failed payment"""
    try:
        payment_data = webhook_data.get('data', {})
        metadata = payment_data.get('metadata', {})
        user_id = metadata.get('user_id')
        
        if user_id:
            logger.info(f"Payment failed for user {user_id}")
        else:
            logger.error("No user_id found in failed payment metadata")
            
    except Exception as e:
        logger.error(f"Error handling payment failure: {e}")
        logger.error(traceback.format_exc())

@payments_blp.route('/payment-status/<payment_id>', methods=['GET'])
@verify_supabase_token
def payment_status(payment_id):
    """Get payment status from DodoPayments"""
    try:
        user_id = g.current_user['id']
        
        # Get DodoPayments client
        client = get_dodo_client()
        
        # Get payment details
        payment = client.payments.retrieve(payment_id)
        
        # Check if payment belongs to this user
        metadata = payment.metadata or {}
        if metadata.get('user_id') != user_id:
            return jsonify({'error': 'Payment not found'}), 404
        
        return jsonify({
            'success': True,
            'status': payment.status,
            'payment_id': payment_id,
            'amount': getattr(payment, 'amount', None),
            'currency': getattr(payment, 'currency', None)
        })
        
    except Exception as e:
        logger.error(f"Error getting payment status: {e}")
        return jsonify({'error': 'Failed to get payment status'}), 500

@payments_blp.route('/verify-payment', methods=['POST'])
@verify_supabase_token
def verify_payment():
    """Manually verify payment and upgrade user (fallback when webhook fails)"""
    try:
        user_id = g.current_user['id']
        
        # Get payment ID from request
        data = request.get_json()
        payment_id = data.get('payment_id')
        
        if not payment_id:
            return jsonify({'error': 'Payment ID required'}), 400
        
        # Get DodoPayments client
        client = get_dodo_client()
        
        # Get payment details
        payment = client.payments.retrieve(payment_id)
        
        # Check if payment belongs to this user and is successful
        metadata = payment.metadata or {}
        if metadata.get('user_id') != user_id:
            return jsonify({'error': 'Payment not found'}), 404
        
        if payment.status != 'completed':
            return jsonify({'error': 'Payment not completed'}), 400
        
        # Upgrade user to paid subscription
        result = upgrade_to_paid(user_id)
        
        if result.get('success'):
            return jsonify({
                'success': True,
                'message': 'Payment verified and subscription upgraded'
            })
        else:
            return jsonify({
                'success': False,
                'error': 'Failed to upgrade subscription'
            }), 500
        
    except Exception as e:
        logger.error(f"Error verifying payment: {e}")
        return jsonify({'error': 'Failed to verify payment'}), 500
