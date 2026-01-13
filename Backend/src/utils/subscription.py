import os
import datetime
import time
import logging
from supabase import create_client, Client
from flask import current_app

logger = logging.getLogger(__name__)

def get_user_subscription_status(user_id):
    """
    Check if user has an active subscription
    
    Args:
        user_id: The user ID to check
        
    Returns:
        Dict with subscription status and details
    """
    try:
        supabase_url = current_app.config['SUPABASE_URL']
        supabase_key = os.getenv('SUPABASE_SERVICE_ROLE_KEY')
        
        if not supabase_key:
            return {"is_paid": False, "error": "Database configuration error"}
            
        supabase: Client = create_client(supabase_url, supabase_key)
        
        # Get subscription record for user
        result = supabase.table('subscriptions').select('*').eq('user_id', user_id).execute()
        
        if not result.data:
            # No subscription record found - user is on free plan
            return {
                "is_paid": False,
                "is_trial": True,
                "trial_days_left": 3,
                "expiry_date": None,
                "has_auto_generated_leads": False
            }
        
        subscription = result.data[0]
        current_time = datetime.datetime.now(datetime.timezone.utc)
        
        # Check if subscription is expired
        if subscription.get('expiry_date'):
            expiry_date = datetime.datetime.fromisoformat(subscription['expiry_date'].replace('Z', '+00:00'))
            if current_time > expiry_date:
                return {
                    "is_paid": False,
                    "is_trial": False,
                    "trial_days_left": 0,
                    "expiry_date": subscription['expiry_date'],
                    "has_auto_generated_leads": subscription.get('has_auto_generated_leads', False)
                }
        
        # Active subscription
        return {
            "is_paid": subscription.get('is_paid', False),
            "is_trial": False,
            "trial_days_left": 0,
            "expiry_date": subscription.get('expiry_date'),
            "has_auto_generated_leads": subscription.get('has_auto_generated_leads', False)
        }
        
    except Exception as e:
        print(f"Error checking subscription status: {e}")
        return {"is_paid": False, "error": str(e)}

def create_subscription_record(user_id):
    """
    Create a new subscription record for a user (default: free trial)
    
    Args:
        user_id: The user ID
        
    Returns:
        Dict with success status
    """
    try:
        supabase_url = current_app.config['SUPABASE_URL']
        supabase_key = os.getenv('SUPABASE_SERVICE_ROLE_KEY')
        
        if not supabase_key:
            return {"success": False, "error": "Database configuration error"}
            
        supabase: Client = create_client(supabase_url, supabase_key)
        
        # Check if subscription already exists
        existing = supabase.table('subscriptions').select('user_id').eq('user_id', user_id).execute()
        
        if existing.data:
            return {"success": True, "message": "Subscription record already exists"}
        
        # Create new subscription record (free trial by default)
        subscription_data = {
            'user_id': user_id,
            'is_paid': False,
            'purchase_date': None,
            'expiry_date': None,
            'has_auto_generated_leads': False,
            'created_at': datetime.datetime.now(datetime.timezone.utc).isoformat()
        }
        
        result = supabase.table('subscriptions').insert(subscription_data).execute()
        
        if result.data:
            return {"success": True, "message": "Subscription record created"}
        else:
            return {"success": False, "error": "Failed to create subscription record"}
            
    except Exception as e:
        print(f"Error creating subscription record: {e}")
        return {"success": False, "error": str(e)}

def upgrade_to_paid(user_id, max_retries=3):
    """
    Upgrade user to paid subscription with retry logic
    
    Args:
        user_id: The user ID
        max_retries: Maximum number of retry attempts
        
    Returns:
        Dict with success status
    """
    for attempt in range(max_retries):
        try:
            supabase_url = current_app.config['SUPABASE_URL']
            supabase_key = os.getenv('SUPABASE_SERVICE_ROLE_KEY')
            
            if not supabase_key:
                return {"success": False, "error": "Database configuration error"}
                
            supabase: Client = create_client(supabase_url, supabase_key)
            
            # Validate user_id exists
            if not user_id or not isinstance(user_id, str):
                return {"success": False, "error": "Invalid user_id"}
            
            # Check if subscription record exists
            existing = supabase.table('subscriptions').select('*').eq('user_id', user_id).execute()
            if not existing.data:
                return {"success": False, "error": "No subscription record found to upgrade"}
            
            # Check if already paid
            if existing.data[0].get('is_paid', False):
                return {"success": True, "message": "User already has paid subscription"}
            
            current_time = datetime.datetime.now(datetime.timezone.utc)
            expiry_time = current_time + datetime.timedelta(days=30)  # 30 days from now
            
            # Update subscription to paid with transaction-like behavior
            update_data = {
                'is_paid': True,
                'purchase_date': current_time.isoformat(),
                'expiry_date': expiry_time.isoformat(),
                'updated_at': current_time.isoformat()
            }
            
            # Use a more robust update with conditions
            result = supabase.table('subscriptions').update(update_data).eq('user_id', user_id).eq('is_paid', False).execute()
            
            # Check if any rows were actually updated
            if result.data:
                logger.info(f"Successfully upgraded user {user_id} to paid subscription")
                
                # Schedule recurring premium lead generation
                try:
                    from src.utils.scheduler import schedule_premium_lead_generation, get_scheduler
                    
                    # Get Flask app instance from current_app
                    app = current_app._get_current_object()
                    
                    # Schedule the recurring job
                    schedule_result = schedule_premium_lead_generation(
                        user_id=user_id,
                        purchase_date=current_time,
                        expiry_date=expiry_time,
                        app=app
                    )
                    
                    if schedule_result.get('success'):
                        logger.info(f"✅ Scheduled recurring premium job for user {user_id}")
                    else:
                        logger.error(f"❌ Failed to schedule job: {schedule_result.get('error')}")
                        # Don't fail the upgrade - just log the error
                        
                except Exception as e:
                    logger.error(f"❌ Error scheduling premium job for user {user_id}: {e}")
                    # Don't fail the upgrade - user is still upgraded, just job didn't start
                
                return {"success": True, "message": "Subscription upgraded successfully"}
            else:
                logger.warning(f"No rows updated for user {user_id} - may have been upgraded by another process")
                return {"success": False, "error": "Failed to upgrade subscription - please try again"}
                
        except Exception as e:
            logger.error(f"Error upgrading subscription for user {user_id} (attempt {attempt + 1}): {e}")
            if attempt == max_retries - 1:
                return {"success": False, "error": str(e)}
            time.sleep(1)  # Wait before retry
    
    return {"success": False, "error": "Failed to upgrade subscription after all retries"}

def mark_auto_generation_complete(user_id):
    """
    Mark that initial leads have been auto-generated for a user
    
    Args:
        user_id: The user ID
        
    Returns:
        Dict with success status
    """
    try:
        supabase_url = current_app.config['SUPABASE_URL']
        supabase_key = os.getenv('SUPABASE_SERVICE_ROLE_KEY')
        
        if not supabase_key:
            return {"success": False, "error": "Database configuration error"}
            
        supabase: Client = create_client(supabase_url, supabase_key)
        
        # Update the subscription record to mark auto-generation as complete
        current_time = datetime.datetime.now(datetime.timezone.utc)
        update_data = {
            'has_auto_generated_leads': True,
            'updated_at': current_time.isoformat()
        }
        
        result = supabase.table('subscriptions').update(update_data).eq('user_id', user_id).execute()
        
        if result.data:
            return {"success": True, "message": "Auto-generation marked as complete"}
        else:
            return {"success": False, "error": "Failed to update subscription record"}
            
    except Exception as e:
        logger.error(f"Error marking auto-generation complete for user {user_id}: {e}")
        return {"success": False, "error": str(e)}
