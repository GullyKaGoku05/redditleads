# Premium Recurring Lead Generation - APScheduler System

## 🎯 Overview

This system provides **automatic, recurring lead generation** for premium users every 3 hours, running 24/7 until subscription expires.

---

## ✅ System Status

**Backend:**
- ✅ APScheduler installed and configured
- ✅ SQLite job persistence enabled (`jobs.sqlite`)
- ✅ Scheduler starts automatically with Flask app
- ✅ Graceful shutdown on app exit

**Current Configuration:**
- **Interval:** 1 minute (TESTING MODE)
- **First Trigger:** 10 seconds after upgrade
- **Lead Drip:** 10-second intervals between leads
- **Duration:** 30 days from purchase

---

## 🚀 How It Works

### 1. User Upgrades to Premium

```
User pays at 14:10:00
└─> Payment webhook received
    └─> upgrade_to_paid(user_id) called
        ├─> Database updated:
        │   - is_paid = TRUE
        │   - purchase_date = 2025-01-01 14:10:00
        │   - expiry_date = 2025-01-31 14:10:00
        │
        └─> APScheduler job created:
            - Job ID: premium_recurring_{user_id}
            - First run: 14:10:10 (10 seconds later)
            - Interval: 1 minute (TESTING) or 3 hours (PRODUCTION)
            - End date: 2025-01-31 14:10:00
```

### 2. Recurring Job Execution

```
Every 3 hours:
├─> premium_lead_generator(user_id) is called
│   ├─> Verify user is still premium
│   ├─> Call generate_leads(user_id)
│   │   ├─> Scrape Reddit for new posts
│   │   ├─> AI filters relevant posts
│   │   ├─> Generate AI comments/DMs
│   │   └─> Save leads with drip schedule
│   │
│   ├─> If successful: Log lead count
│   └─> If no new leads: Log warning, continue job
│
└─> Job automatically reschedules for 3 hours later
```

### 3. Lead Delivery (Drip System)

```
Each trigger generates ~5 leads:
├─> Lead #1: scheduled_at = NOW
├─> Lead #2: scheduled_at = NOW + 10s
├─> Lead #3: scheduled_at = NOW + 20s
├─> Lead #4: scheduled_at = NOW + 30s
└─> Lead #5: scheduled_at = NOW + 40s

Frontend polls /get-leads every few seconds
Backend returns only leads where scheduled_at <= current_time
Result: Leads appear gradually over ~40 seconds
```

---

## 🧪 Testing Guide

### Step 1: Verify Scheduler is Running

```bash
curl http://localhost:8081/health
# Expected: {"status": "healthy"}

# Check backend logs for:
# ✅ APScheduler started successfully
```

### Step 2: Upgrade a Test User to Premium

**Option A: Via Frontend**
1. Log in as a test user
2. Go to Billing page
3. Click upgrade button
4. Complete payment

**Option B: Via API (Manual Testing)**
```bash
# Get your auth token from browser DevTools
TOKEN="your_supabase_auth_token"

# Upgrade to premium
curl -X POST http://localhost:8081/upgrade-subscription \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"

# Expected response:
# {
#   "message": "Subscription upgraded successfully",
#   "expiry_date": "2025-02-07T14:10:00..."
# }
```

### Step 3: Check Scheduled Job

```bash
# Check if job was created
curl http://localhost:8081/scheduled-jobs \
  -H "Authorization: Bearer $TOKEN"

# Expected response:
# {
#   "id": "premium_recurring_abc123",
#   "name": "Premium Lead Generation for abc123",
#   "next_run_time": "2025-01-01T14:10:10",
#   "trigger": "interval[0:01:00]",
#   "active": true
# }
```

### Step 4: Monitor Job Execution

**Watch backend logs:**
```
🔄 Premium trigger fired for user abc123
✅ Generated 5 leads for premium user abc123
📊 Leads scheduled with 10-second drip intervals

(1 minute later - TESTING MODE)

🔄 Premium trigger fired for user abc123
⚠️ No new leads for user abc123: No unique leads found
⏭️ Will retry in 3 hours
```

### Step 5: Verify Lead Delivery

1. Go to Leads page in frontend
2. Watch leads appear one by one (10-second gaps)
3. Refresh after 1 minute (or 3 hours in production)
4. See new batch of leads

---

## 🔧 Configuration

### Switch to Production Mode (3-hour interval)

**File:** `Backend/src/utils/scheduler.py` (Line 157)

**Change from:**
```python
minutes=1,  # TESTING: 1 minute interval
```

**To:**
```python
hours=3,  # PRODUCTION: 3 hour interval
```

Also update line 169:
```python
logger.info(f"   Interval: 1 minute")  # Change to: 3 hours
```

### Adjust First Trigger Delay

**File:** `Backend/src/utils/scheduler.py` (Line 151)

**Current:** 10 seconds
```python
first_run = purchase_date + datetime.timedelta(seconds=10)
```

**Options:**
- Immediate: `seconds=0`
- 30 seconds: `seconds=30`
- 1 minute: `minutes=1`

---

## 📊 Monitoring & Debugging

### Check Active Jobs

```bash
# Get all scheduled jobs for current user
curl http://localhost:8081/scheduled-jobs \
  -H "Authorization: Bearer $TOKEN"
```

### Backend Logs

Look for these log messages:

**Job Creation:**
```
📅 Scheduled premium recurring job for user abc123
   Job ID: premium_recurring_abc123
   First run: 2025-01-01T14:10:10
   Interval: 3 hours
   End date: 2025-01-31T14:10:00
   Total triggers: ~240
```

**Job Execution:**
```
🔄 Premium trigger fired for user abc123
✅ Generated 5 leads for premium user abc123
📊 Leads scheduled with 10-second drip intervals
```

**No New Leads:**
```
⚠️ No new leads for user abc123: No unique leads found
⏭️ Will retry in 3 hours
```

**Job Cancellation:**
```
⏰ Subscription expired for user abc123 - removing job
🗑️ Cancelled premium job for user abc123
```

### Check SQLite Job Database

```bash
cd /Users/neelshah/Downloads/Leaad/Backend
sqlite3 jobs.sqlite "SELECT id, next_run_time FROM apscheduler_jobs;"
```

---

## 🔄 Lifecycle Management

### When User Upgrades
✅ Job created automatically via `upgrade_to_paid()`

### When Subscription Expires
✅ Job auto-stops (APScheduler end_date)
✅ Additional safety check in `premium_lead_generator()`

### When Server Restarts
✅ Jobs persist in `jobs.sqlite`
✅ APScheduler reloads and resumes jobs
✅ No missed triggers (within grace period)

### Manual Job Cancellation
```python
from src.utils.scheduler import cancel_premium_lead_generation
cancel_premium_lead_generation(user_id)
```

---

## 📈 Expected Performance

### Lead Generation Rate

| Time | Event | Cumulative Leads |
|------|-------|------------------|
| T+0h | Onboarding | 5 leads |
| T+10s | First premium trigger | 10 leads |
| T+3h | Trigger #2 | 15 leads |
| T+6h | Trigger #3 | 20 leads |
| T+24h | 8 triggers/day | ~40 leads/day |
| T+30d | 240 triggers | ~1,200 leads/month |

**Note:** Actual numbers may vary based on:
- Reddit post availability
- Duplicate filtering
- Subreddit activity

---

## ⚠️ Important Notes

### 1. Server Must Run 24/7
- APScheduler runs in Flask process
- If server stops, jobs pause
- Jobs resume when server restarts

### 2. Job Persistence
- Jobs stored in `jobs.sqlite` file
- **Backup this file** for disaster recovery
- Don't delete while server is running

### 3. Timezone
- All times are UTC
- APScheduler handles timezone conversion

### 4. Resource Usage
- 8 triggers/day per premium user
- Each trigger: Reddit scraping + AI processing
- Monitor API costs and rate limits

### 5. Duplicate Prevention
- Backend deduplicates leads by Reddit post ID
- If no new posts → 0 leads generated (job continues)
- User sees gradual accumulation of unique leads

---

## 🐛 Troubleshooting

### Issue: Job Not Creating

**Check:**
1. Is APScheduler running? (check backend logs for "✅ APScheduler started")
2. Did payment succeed? (check database: `is_paid = true`)
3. Check logs for "📅 Scheduled premium recurring job"

**Solution:**
- Restart backend
- Try manual upgrade via `/upgrade-subscription`

### Issue: Job Not Firing

**Check:**
1. Is job scheduled? `curl /scheduled-jobs`
2. Check `jobs.sqlite` exists
3. Look for error logs

**Solution:**
- Check backend logs
- Verify job hasn't been removed
- Restart backend to reload jobs

### Issue: No Leads Generated

**Check:**
1. Logs show "⚠️ No new leads"?
2. Reddit may have no new posts
3. All posts may be duplicates

**Solution:**
- This is normal! Job continues trying
- Wait for next trigger (3 hours)
- Check different time of day (more Reddit activity)

### Issue: Too Many API Calls

**Check:**
- Is interval set to 1 minute (testing mode)?

**Solution:**
- Change to `hours=3` for production
- Restart backend

---

## 🎯 Production Deployment Checklist

- [ ] Change interval from `minutes=1` to `hours=3`
- [ ] Update log message from "1 minute" to "3 hours"
- [ ] Test payment flow end-to-end
- [ ] Verify job persists across server restart
- [ ] Monitor API costs for first week
- [ ] Set up alerts for failed job executions
- [ ] Backup `jobs.sqlite` regularly
- [ ] Configure process manager (systemd/supervisor) to keep backend running

---

## 📝 Quick Reference

### Key Files
- `Backend/src/utils/scheduler.py` - Scheduler logic
- `Backend/src/utils/subscription.py` - Job creation on upgrade
- `Backend/app.py` - Scheduler initialization
- `Backend/jobs.sqlite` - Job persistence database

### Key Functions
- `init_scheduler(app)` - Initialize APScheduler
- `premium_lead_generator(user_id, app)` - Generate leads (called every 3 hours)
- `schedule_premium_lead_generation()` - Create recurring job
- `cancel_premium_lead_generation()` - Cancel job

### Key Endpoints
- `POST /upgrade-subscription` - Upgrade and start job
- `GET /scheduled-jobs` - Check job status (debug)

---

## 🚀 Next Steps

1. **Test with 1-minute interval** (currently active)
   - Upgrade a test user
   - Wait 10 seconds for first trigger
   - Wait 1 minute for second trigger
   - Verify leads appear with 10-second drips

2. **Switch to 3-hour interval**
   - Change `minutes=1` to `hours=3`
   - Restart backend

3. **Deploy to production**
   - Deploy backend to Google Cloud VM
   - Ensure process runs 24/7 (use systemd or supervisor)
   - Monitor logs for job executions

---

**System is ready for testing!** 🎉

