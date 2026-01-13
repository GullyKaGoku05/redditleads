from flask.views import MethodView
from flask_smorest import Blueprint
from flask import jsonify, request, g, current_app
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from src.utils.auth import verify_supabase_token
from src.utils.subscription import get_user_subscription_status, create_subscription_record, upgrade_to_paid, mark_auto_generation_complete
import os
import traceback
import logging

# Set up logging
logger = logging.getLogger(__name__)

# Create blueprint
blp = Blueprint('subscription', 'subscription', description='Subscription management')

# Rate limits
RATE_LIMITS = {
    'GET_SUBSCRIPTION_STATUS': "10 per minute",
    'UPGRADE_SUBSCRIPTION': "5 per minute",
}

# Initialize limiter
limiter = Limiter(
    key_func=get_remote_address,
    default_limits=["200 per day", "50 per hour"]
)

@blp.route('/subscription-status')
class GetSubscriptionStatus(MethodView):
    @verify_supabase_token
    @limiter.limit(RATE_LIMITS['GET_SUBSCRIPTION_STATUS'])
    def get(self):
        """Get current subscription status for the authenticated user"""
        try:
            user_id = g.current_user['id']
            logger.info(f"Fetching subscription status for user {user_id}")
            
            # Get subscription status
            status = get_user_subscription_status(user_id)
            
            if 'error' in status:
                logger.error(f"Error fetching subscription status: {status['error']}")
                return jsonify({'error': status['error']}), 500
            
            logger.info(f"Subscription status for user {user_id}: {status}")
            return jsonify(status)
            
        except Exception as e:
            logger.error(f"Unexpected error in get-subscription-status: {e}")
            logger.error(traceback.format_exc())
            return jsonify({'error': 'Internal server error'}), 500

@blp.route('/auto-generate-initial-leads')
class AutoGenerateInitialLeads(MethodView):
    @verify_supabase_token
    def post(self):
        """Auto-generate initial leads for free users (one-time only)"""
        try:
            user_id = g.current_user['id']
            logger.info(f"Auto-generating initial leads for user {user_id}")
            
            # Check subscription status first
            status = get_user_subscription_status(user_id)
            
            if 'error' in status:
                logger.error(f"Error fetching subscription status: {status['error']}")
                return jsonify({'error': status['error']}), 500
            
            # Only allow for free users who haven't auto-generated leads yet
            if status.get('is_paid', False):
                logger.info(f"User {user_id} is premium - skipping auto-generation")
                return jsonify({'message': 'Premium users do not need auto-generation', 'success': True})
            
            if status.get('has_auto_generated_leads', False):
                logger.info(f"User {user_id} already has auto-generated leads - skipping")
                return jsonify({'message': 'Initial leads already generated', 'success': True})
            
            # Mark auto-generation as started IMMEDIATELY to prevent race conditions
            logger.info(f"Marking auto-generation as started for user {user_id}")
            mark_result = mark_auto_generation_complete(user_id)
            
            if not mark_result.get('success', False):
                logger.error(f"Failed to mark auto-generation as started for user {user_id}: {mark_result.get('error')}")
                return jsonify({'error': 'Failed to start auto-generation process'}), 500
            
            # Import the lead generation function
            from src.routes.leads import generate_leads
            
            # Generate leads for the user
            result = generate_leads(user_id)
            
            if result.get('success', False):
                logger.info(f"Successfully auto-generated leads for user {user_id}")
                return jsonify({
                    'message': 'Initial leads generated successfully',
                    'success': True,
                    'leads_generated': len(result.get('data', []))
                })
            else:
                logger.error(f"Failed to generate leads for user {user_id}: {result.get('error')}")
                # Note: Flag is already set, so won't retry on next request
                return jsonify({'error': result.get('error', 'Failed to generate leads')}), 500
            
        except Exception as e:
            logger.error(f"Unexpected error in auto-generate-initial-leads: {e}")
            logger.error(traceback.format_exc())
            return jsonify({'error': 'Internal server error'}), 500

@blp.route('/create-subscription')
class CreateSubscription(MethodView):
    @verify_supabase_token
    def post(self):
        """Create a subscription record for the authenticated user (free trial)"""
        try:
            user_id = g.current_user['id']
            logger.info(f"Creating subscription record for user {user_id}")
            
            # Create subscription record
            result = create_subscription_record(user_id)
            
            if not result['success']:
                logger.error(f"Error creating subscription: {result['error']}")
                return jsonify({'error': result['error']}), 500
            
            logger.info(f"Subscription record created for user {user_id}")
            return jsonify({"message": "Subscription record created successfully"})
            
        except Exception as e:
            logger.error(f"Unexpected error in create-subscription: {e}")
            logger.error(traceback.format_exc())
            return jsonify({'error': 'Internal server error'}), 500

@blp.route('/upgrade-subscription')
class UpgradeSubscription(MethodView):
    @verify_supabase_token
    @limiter.limit(RATE_LIMITS['UPGRADE_SUBSCRIPTION'])
    def post(self):
        """Upgrade user to paid subscription"""
        try:
            user_id = g.current_user['id']
            logger.info(f"Upgrading subscription for user {user_id}")
            
            # Upgrade to paid
            result = upgrade_to_paid(user_id)
            
            if not result['success']:
                logger.error(f"Error upgrading subscription: {result['error']}")
                return jsonify({'error': result['error']}), 500
            
            logger.info(f"Subscription upgraded for user {user_id}")
            return jsonify({
                "message": "Subscription upgraded successfully",
                "expiry_date": result.get('expiry_date')
            })
            
        except Exception as e:
            logger.error(f"Unexpected error in upgrade-subscription: {e}")
            logger.error(traceback.format_exc())
            return jsonify({'error': 'Internal server error'}), 500

@blp.route('/scheduled-jobs')
class ScheduledJobs(MethodView):
    @verify_supabase_token
    def get(self):
        """Get scheduled jobs for the authenticated user (debug endpoint)"""
        try:
            from src.utils.scheduler import get_user_job_info
            user_id = g.current_user['id']
            
            job_info = get_user_job_info(user_id)
            return jsonify(job_info if job_info else {"active": False})
            
        except Exception as e:
            logger.error(f"Error getting scheduled jobs: {e}")
            return jsonify({'error': 'Internal server error'}), 500
