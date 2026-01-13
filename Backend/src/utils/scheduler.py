"""
APScheduler-based background job scheduler for premium lead generation.

This module provides:
- Recurring lead generation for premium users (every 3 hours)
- Persistent job storage (survives server restarts)
- Automatic job lifecycle management (start/stop based on subscription)
"""

from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.jobstores.sqlalchemy import SQLAlchemyJobStore
from apscheduler.executors.pool import ThreadPoolExecutor
import logging
import datetime
import os
from flask import current_app

logger = logging.getLogger(__name__)

# Global scheduler instance
scheduler = None

def init_scheduler(app):
    """
    Initialize APScheduler with SQLite persistence.
    
    Args:
        app: Flask application instance
        
    Returns:
        BackgroundScheduler instance
    """
    global scheduler
    
    # Configure job store (SQLite for persistence)
    jobstores = {
        'default': SQLAlchemyJobStore(url='sqlite:///jobs.sqlite')
    }
    
    # Configure executors
    executors = {
        'default': ThreadPoolExecutor(max_workers=10)
    }
    
    # Configure job defaults
    job_defaults = {
        'coalesce': False,  # Run all missed jobs
        'max_instances': 1,  # Only one instance per job at a time
        'misfire_grace_time': 3600  # 1 hour grace period for missed jobs
    }
    
    # Create scheduler
    scheduler = BackgroundScheduler(
        jobstores=jobstores,
        executors=executors,
        job_defaults=job_defaults,
        timezone='UTC'
    )
    
    logger.info("✅ APScheduler initialized with SQLite persistence")
    return scheduler


def get_scheduler():
    """Get the global scheduler instance."""
    return scheduler


def premium_lead_generator(user_id, app):
    """
    Generate leads for a premium user (called by APScheduler every 3 hours).
    
    This function:
    1. Verifies user is still premium
    2. Calls generate_leads() to fetch new Reddit posts
    3. Saves leads with drip-feed scheduling (10s intervals)
    4. Logs results
    5. Continues even if no new leads found
    
    Args:
        user_id: User ID to generate leads for
        app: Flask app instance (needed for app context)
    """
    with app.app_context():
        try:
            logger.info(f"🔄 Premium trigger fired for user {user_id}")
            
            # Import here to avoid circular dependency
            from src.utils.subscription import get_user_subscription_status
            from src.routes.leads import generate_leads
            
            # Verify user is still premium
            status = get_user_subscription_status(user_id)
            
            if 'error' in status:
                logger.error(f"❌ Error checking subscription for user {user_id}: {status['error']}")
                return
            
            if not status.get('is_paid', False):
                logger.info(f"❌ User {user_id} no longer premium - removing job")
                scheduler.remove_job(f'premium_recurring_{user_id}')
                return
            
            # Check if subscription has expired
            expiry_date = status.get('expiry_date')
            if expiry_date:
                expiry_dt = datetime.datetime.fromisoformat(expiry_date.replace('Z', '+00:00'))
                if expiry_dt <= datetime.datetime.now(datetime.timezone.utc):
                    logger.info(f"⏰ Subscription expired for user {user_id} - removing job")
                    scheduler.remove_job(f'premium_recurring_{user_id}')
                    return
            
            # Generate leads
            result = generate_leads(user_id)
            
            if result.get('success'):
                lead_count = len(result.get('data', []))
                logger.info(f"✅ Generated {lead_count} leads for premium user {user_id}")
                logger.info(f"📊 Leads scheduled with 10-second drip intervals")
            else:
                error_msg = result.get('error', 'Unknown error')
                logger.warning(f"⚠️ No new leads for user {user_id}: {error_msg}")
                logger.info(f"⏭️ Will retry in 3 hours")
                # Don't stop the job - keep trying
            
        except Exception as e:
            logger.error(f"❌ Error in premium_lead_generator for user {user_id}: {e}")
            logger.error(f"Traceback: ", exc_info=True)
            # Don't stop the job - keep trying


def schedule_premium_lead_generation(user_id, purchase_date, expiry_date, app):
    """
    Schedule recurring lead generation for a premium user.
    
    Creates an APScheduler job that:
    - Runs every 3 hours
    - First run: 10 seconds after payment
    - Automatically stops after subscription expires
    
    Args:
        user_id: User ID to generate leads for
        purchase_date: Datetime when subscription was purchased
        expiry_date: Datetime when subscription expires
        app: Flask app instance
    """
    try:
        job_id = f'premium_recurring_{user_id}'
        
        # Calculate first run time (10 seconds after purchase)
        first_run = purchase_date + datetime.timedelta(seconds=10)
        
        # Schedule recurring job
        scheduler.add_job(
            func=premium_lead_generator,
            trigger='interval',
            hours=3,  # TESTING: 1 minute interval (change to hours=3 for production)
            id=job_id,
            args=[user_id, app],
            next_run_time=first_run,
            end_date=expiry_date,
            replace_existing=True,
            name=f'Premium Lead Generation for {user_id}'
        )
        
        logger.info(f"📅 Scheduled premium recurring job for user {user_id}")
        logger.info(f"   Job ID: {job_id}")
        logger.info(f"   First run: {first_run.isoformat()}")
        logger.info(f"   Interval: 3 hours")
        logger.info(f"   End date: {expiry_date.isoformat()}")
        logger.info(f"   Total triggers: ~{((expiry_date - purchase_date).days * 24) // 3}")
        
        return {"success": True, "job_id": job_id}
        
    except Exception as e:
        logger.error(f"❌ Error scheduling premium job for user {user_id}: {e}")
        return {"success": False, "error": str(e)}


def cancel_premium_lead_generation(user_id):
    """
    Cancel recurring lead generation for a user.
    
    Args:
        user_id: User ID to cancel job for
        
    Returns:
        Dict with success status
    """
    try:
        job_id = f'premium_recurring_{user_id}'
        
        if scheduler.get_job(job_id):
            scheduler.remove_job(job_id)
            logger.info(f"🗑️ Cancelled premium job for user {user_id}")
            return {"success": True}
        else:
            logger.warning(f"⚠️ No active job found for user {user_id}")
            return {"success": False, "error": "No active job found"}
            
    except Exception as e:
        logger.error(f"❌ Error cancelling job for user {user_id}: {e}")
        return {"success": False, "error": str(e)}


def get_scheduled_jobs():
    """
    Get all currently scheduled jobs (for debugging/monitoring).
    
    Returns:
        List of job information dictionaries
    """
    try:
        jobs = scheduler.get_jobs()
        job_info = []
        
        for job in jobs:
            job_info.append({
                'id': job.id,
                'name': job.name,
                'next_run_time': job.next_run_time.isoformat() if job.next_run_time else None,
                'trigger': str(job.trigger)
            })
        
        return job_info
        
    except Exception as e:
        logger.error(f"❌ Error getting scheduled jobs: {e}")
        return []


def get_user_job_info(user_id):
    """
    Get job information for a specific user.
    
    Args:
        user_id: User ID to check
        
    Returns:
        Dict with job information or None if no job exists
    """
    try:
        job_id = f'premium_recurring_{user_id}'
        job = scheduler.get_job(job_id)
        
        if job:
            return {
                'id': job.id,
                'name': job.name,
                'next_run_time': job.next_run_time.isoformat() if job.next_run_time else None,
                'trigger': str(job.trigger),
                'active': True
            }
        else:
            return {
                'active': False
            }
            
    except Exception as e:
        logger.error(f"❌ Error getting job info for user {user_id}: {e}")
        return None

