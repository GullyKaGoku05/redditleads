# ✅ ZENITH44 PRE-DEPLOYMENT CHECKLIST

## 🔧 ISSUES FOUND & FIXED

### ✅ Fixed Just Now:
1. **Missing dependencies in requirements.txt**
   - Added: `google-generativeai==0.8.5`
   - Added: `dodopayments==1.53.5`
   - Added: `gunicorn==21.2.0` (for production server)

### ✅ Fixed Earlier:
2. **Payment idempotency bug** - Implemented `payments_log` table
3. **Unprotected endpoint** - Added auth to `/generate-product-details`
4. **RLS security** - Enabled on `payments_log` table

---

## 📋 PREREQUISITE CHECKLIST

### 🔑 REQUIRED BEFORE DEPLOYMENT

#### 1. Domain Names (REQUIRED)

**You need to purchase:**
- [ ] **Frontend domain**: `zenith44.com` (or similar)
  - Recommended: Namecheap, Google Domains, Cloudflare
  - Cost: $10-15/year
  
- [ ] **Backend domain**: `api.zenith44.com` (subdomain)
  - Setup: Point to GCP VM IP address
  - Cost: FREE (included with domain)

**Why needed:**
- SSL certificates require domain names
- Can't use IP addresses for HTTPS
- Professional appearance

---

#### 2. DodoPayments Webhook Secret (CRITICAL)

**Current status:**
```bash
# Backend/.env
DODO_PAYMENTS_WEBHOOK_SECRET=your-webhook-secret  # ❌ PLACEHOLDER!
```

**How to get real secret:**
1. Login to: https://dashboard.dodopayments.com/
2. Go to: Settings → Webhooks
3. Find or create webhook endpoint: `https://api.zenith44.com/payments/webhook`
4. Copy the "Signing Secret"
5. Update Backend/.env

**Why critical:**
- Without it, webhook verification fails
- Payments won't activate premium subscriptions
- Users won't get upgraded

---

#### 3. Update Environment Files

**Backend/.env (for production):**
```bash
# These are FINE (no changes needed):
GROQ_API_KEY=gsk_...
GEMINI_API_KEY=AIza...
REDDIT_CLIENT=...
REDDIT_SECRET=...
SUPABASE_URL=https://kjonoodgrmegquemamvz.supabase.co
SUPABASE_JWT_SECRET=...
SUPABASE_SERVICE_ROLE_KEY=...
SUPABASE_ANON_KEY=...

# THESE NEED UPDATING:
DODO_PAYMENTS_WEBHOOK_SECRET=<GET_FROM_DODOPAYMENTS_DASHBOARD>

# ADD THIS LINE:
FLASK_DEBUG=False
```

**Frontend/.env (for production):**
```bash
# These are FINE:
VITE_SUPABASE_URL=https://kjonoodgrmegquemamvz.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...

# UPDATE THESE:
VITE_API_BASE_URL=https://api.zenith44.com  # Your backend domain
VITE_DEBUG_MODE=false  # Turn off debug

# KEEP THESE:
VITE_API_TIMEOUT=30000
VITE_ENABLE_ANALYTICS=false
VITE_MAX_RETRIES=3
```

---

#### 4. Update Backend Code for Production

**File: `Backend/app.py` - Line 32**

**Current (WRONG for production):**
```python
"origins": ["http://localhost:5173", "http://127.0.0.1:5500", "http://localhost:5500"],
```

**Update to:**
```python
"origins": [
    "http://localhost:5173",  # Keep for local dev
    "https://zenith44.com",   # Your production frontend
    "https://www.zenith44.com"  # With www subdomain
],
```

**File: `Backend/app.py` - Line 93**

**Current (WRONG for production):**
```python
app.run(port=8081, debug=True, host='0.0.0.0')
```

**Update to:**
```python
debug_mode = os.getenv('FLASK_DEBUG', 'False') == 'True'
app.run(port=8081, debug=debug_mode, host='0.0.0.0')
```

---

#### 5. GitHub Repository Setup

**Create .gitignore files:**

**Backend/.gitignore:**
```
.env
venv/
__pycache__/
*.pyc
*.pyo
*.sqlite
*.db
.DS_Store
logs/
*.log
```

**Frontend/.gitignore:**
```
node_modules/
dist/
.env
.env.local
.DS_Store
```

**Why important:**
- Don't commit secrets to GitHub
- Keep repo clean
- Faster deployments

---

#### 6. Create Production Config Files

**Backend/gunicorn.conf.py:**
```python
# Gunicorn configuration for production
bind = "127.0.0.1:8081"
workers = 5  # (2 x vCPUs) + 1
worker_class = "sync"
worker_connections = 1000
timeout = 120  # For long lead generation requests
keepalive = 5
max_requests = 1000
max_requests_jitter = 100

# Logging
accesslog = "/home/zenith44/logs/gunicorn_access.log"
errorlog = "/home/zenith44/logs/gunicorn_error.log"
loglevel = "info"
```

---

## 🧪 PRE-DEPLOYMENT TESTING

### Run These Tests Locally:

#### Test 1: Backend Dependencies
```bash
cd Backend
python -m venv test_venv
source test_venv/bin/activate
pip install -r requirements.txt

# Should complete without errors
# If errors occur, dependencies are wrong
```

#### Test 2: Environment Variables
```bash
cd Backend
source venv/bin/activate
python -c "
import os
from dotenv import load_dotenv
load_dotenv()

required = [
    'GROQ_API_KEY',
    'GEMINI_API_KEY', 
    'REDDIT_CLIENT',
    'REDDIT_SECRET',
    'SUPABASE_URL',
    'SUPABASE_JWT_SECRET',
    'SUPABASE_SERVICE_ROLE_KEY',
    'DODO_PAYMENTS_API_KEY',
    'DODO_PAYMENTS_PRODUCT_ID',
    'DODO_PAYMENTS_WEBHOOK_SECRET'
]

missing = [k for k in required if not os.getenv(k)]
if missing:
    print(f'❌ Missing: {missing}')
else:
    print('✅ All environment variables present')
"
```

#### Test 3: Frontend Build
```bash
cd Frontend
npm run build

# Should create dist/ folder
# If errors occur, fix before deploying
```

#### Test 4: APScheduler
```bash
cd Backend
source venv/bin/activate
python -c "
from src.utils.scheduler import init_scheduler
from app import create_app
app = create_app()
scheduler = init_scheduler(app)
scheduler.start()
print('✅ Scheduler started')
jobs = scheduler.get_jobs()
print(f'✅ Jobs loaded: {len(jobs)}')
scheduler.shutdown()
print('✅ Scheduler shutdown clean')
"
```

---

## 🎯 FINAL PRE-DEPLOYMENT CHECKLIST

### Code Changes Needed:

- [ ] Update `Backend/requirements.txt` - ✅ DONE
- [ ] Add `FLASK_DEBUG=False` to Backend/.env
- [ ] Update CORS origins in `Backend/app.py` (line 32)
- [ ] Update debug mode in `Backend/app.py` (line 93)
- [ ] Create `Backend/.gitignore`
- [ ] Create `Frontend/.gitignore`
- [ ] Create `Backend/gunicorn.conf.py`

### External Services Setup:

- [ ] Purchase domain name (zenith44.com)
- [ ] Configure DNS (point to GCP VM)
- [ ] Get DodoPayments webhook secret
- [ ] Update webhook URL in DodoPayments dashboard

### GCP Setup:

- [ ] Create e2-medium VM instance
- [ ] Reserve static IP address
- [ ] Configure firewall rules (HTTP, HTTPS, SSH)
- [ ] Install dependencies on VM
- [ ] Set up Nginx
- [ ] Configure SSL with Certbot

### Vercel Setup:

- [ ] Connect GitHub repo
- [ ] Set environment variables
- [ ] Deploy frontend
- [ ] Connect custom domain

---

## ⚠️ CRITICAL ISSUES THAT WILL BREAK DEPLOYMENT

### Issue 1: Missing `google-generativeai`
**Problem:** App crashes on startup  
**Fix:** ✅ Added to requirements.txt

### Issue 2: Missing `dodopayments`
**Problem:** Payment endpoints crash  
**Fix:** ✅ Added to requirements.txt

### Issue 3: Missing `gunicorn`
**Problem:** Can't run in production  
**Fix:** ✅ Added to requirements.txt

### Issue 4: CORS only allows localhost
**Problem:** Frontend can't call backend API  
**Fix:** ⏳ Need to add production domain

### Issue 5: Debug mode ON
**Problem:** Exposes stack traces in production  
**Fix:** ⏳ Need to set debug=False

### Issue 6: Webhook secret is placeholder
**Problem:** Payment webhooks fail  
**Fix:** ⏳ Need real secret from DodoPayments

---

## 🚀 DEPLOYMENT TIMELINE

### Day 1 (Today): Preparation
- [x] Fix requirements.txt ✅
- [ ] Update app.py for production
- [ ] Create .gitignore files
- [ ] Create gunicorn.conf.py
- [ ] Push to GitHub
- [ ] Purchase domain name

### Day 2: Backend Deployment
- [ ] Create GCP VM
- [ ] SSH into VM
- [ ] Install dependencies
- [ ] Clone repo
- [ ] Set up .env file
- [ ] Test app manually
- [ ] Set up Gunicorn + systemd
- [ ] Install Nginx
- [ ] Configure SSL

### Day 3: Frontend Deployment
- [ ] Deploy to Vercel
- [ ] Set environment variables
- [ ] Connect custom domain
- [ ] Test end-to-end

### Day 4: Testing & Launch
- [ ] Test signup flow
- [ ] Test onboarding
- [ ] Test payment flow
- [ ] Test premium scheduler
- [ ] Monitor logs
- [ ] Launch! 🎉

---

## 📦 WHAT YOU NEED TO BUY/SETUP

### Required (MUST HAVE):
1. **Domain name** - $10-15/year
   - Example: zenith44.com
   - Buy from: Namecheap, Google Domains, Cloudflare

2. **DodoPayments webhook secret** - FREE
   - Get from DodoPayments dashboard
   - Takes 2 minutes

### Optional (NICE TO HAVE):
3. **Error tracking** - Sentry (FREE tier)
4. **Uptime monitoring** - UptimeRobot (FREE tier)
5. **Analytics** - Google Analytics (FREE)

---

## 🎯 TOTAL COST TO DEPLOY

```
Domain name:           $12/year
GCP VM:                $0 (covered by credits)
Vercel:                $0 (free tier)
Supabase:              $0 (free tier)
DodoPayments:          $0 (pay per transaction)

TOTAL UPFRONT:         $12 (just domain)
MONTHLY (ongoing):     $0 (for 7 months)
```

**That's it! Just $12 to go live.** 🚀

---

## ⏱️ TIME ESTIMATE

- **Code updates**: 15 minutes
- **Buy domain**: 10 minutes
- **GCP VM setup**: 2 hours (first time)
- **Vercel deploy**: 15 minutes
- **Testing**: 1 hour

**Total: ~4 hours to go live**

