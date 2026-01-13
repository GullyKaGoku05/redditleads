# ZENITH44 DATABASE REQUIREMENTS

## Required Tables (8 Total)

### 1. **subscriptions** - User subscription management
```sql
Columns:
- user_id (UUID, PRIMARY KEY)
- is_paid (BOOLEAN) - Premium status
- purchase_date (TIMESTAMP)
- expiry_date (TIMESTAMP)
- has_auto_generated_leads (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

Purpose: Tracks free vs premium users, payment status, expiry dates
Used by: Payment webhooks, subscription status checks, scheduler
```

### 2. **leads** - Generated leads from Reddit
```sql
Columns:
- id (UUID, PRIMARY KEY)
- uid (UUID) - User ID
- title (TEXT)
- selftext (TEXT) - Post content
- url (TEXT) - Reddit URL
- reddit_post_id (TEXT) - For deduplication
- score (INTEGER)
- num_comments (INTEGER)
- author (TEXT)
- subreddit (TEXT)
- date (TIMESTAMP)
- comment (TEXT) - AI generated comment
- ai_generated_dm (TEXT) - AI generated DM
- read (BOOLEAN)
- scheduled_at (TIMESTAMP) - Drip-feed scheduling

Purpose: Stores all leads with AI-generated responses
Used by: Lead generation, dashboard display, scheduler
```

### 3. **products** - User products/services
```sql
Columns:
- id (UUID, PRIMARY KEY)
- user_id (UUID)
- name (TEXT)
- url (TEXT)
- description (TEXT)
- target_audience (TEXT)
- problem_solved (TEXT)
- created_at (TIMESTAMP)

Purpose: Stores user's product information
Used by: Onboarding, lead generation (context for AI)
```

### 4. **lead_subreddits** - Subreddits for each product
```sql
Columns:
- id (UUID, PRIMARY KEY)
- product_id (UUID) - Foreign key to products
- subreddit (TEXT)
- created_at (TIMESTAMP)

Foreign Keys:
- product_id → products.id

Purpose: Maps products to relevant subreddits
Used by: Lead generation (knows where to search)
```

### 5. **posts** - User-generated Reddit posts
```sql
Columns:
- id (UUID, PRIMARY KEY)
- user_id (UUID)
- subreddit (TEXT)
- post_type (TEXT)
- title (TEXT)
- content (TEXT)
- read (BOOLEAN)
- created_at (TIMESTAMP)

Purpose: Stores AI-generated Reddit posts for karma farming
Used by: Reddit post generation feature
```

### 6. **onboarding** - Onboarding completion status
```sql
Columns:
- user_id (UUID, PRIMARY KEY)
- status (BOOLEAN)
- created_at (TIMESTAMP)

Purpose: Tracks which users completed onboarding
Used by: Frontend routing, access control
```

### 7. **search_time** - Next lead search scheduling
```sql
Columns:
- id (UUID, PRIMARY KEY)
- user_id (UUID)
- search_time (TIMESTAMP)
- created_at (TIMESTAMP)

Purpose: Schedules next lead generation for premium users
Used by: Premium scheduler (checks who needs leads)
```

### 8. **payments_log** - Payment idempotency tracking ✅ NEW
```sql
Columns:
- id (UUID, PRIMARY KEY)
- payment_id (VARCHAR(255), UNIQUE) - DodoPayments ID
- user_id (UUID)
- amount (INTEGER)
- currency (VARCHAR(10))
- status (VARCHAR(50))
- processed_at (TIMESTAMP)
- metadata (JSONB)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

Indexes:
- idx_payments_log_payment_id (payment_id)
- idx_payments_log_user_id (user_id)

Purpose: Prevents duplicate webhook processing
Used by: Payment webhook handler
```

## Critical Database Features

### Indexes
- **payments_log.payment_id** - MUST be UNIQUE for idempotency
- **payments_log.user_id** - Fast user lookup

### Foreign Keys
- **lead_subreddits.product_id → products.id**
  Ensures subreddit records are cleaned up when product is deleted

### Data Integrity
1. **User Isolation**: All tables use `user_id` to separate user data
2. **Deduplication**: `leads.reddit_post_id` prevents duplicate leads
3. **Idempotency**: `payments_log.payment_id` prevents duplicate payments
4. **Scheduling**: `leads.scheduled_at` controls drip-feed timing

## Database Health Checks

Run these queries monthly:

```sql
-- Check for users with no subscription record
SELECT DISTINCT uid FROM leads 
WHERE uid NOT IN (SELECT user_id FROM subscriptions);

-- Check for orphaned lead_subreddits
SELECT * FROM lead_subreddits 
WHERE product_id NOT IN (SELECT id FROM products);

-- Check payment log integrity
SELECT COUNT(*) as duplicate_payments
FROM (
    SELECT payment_id, COUNT(*) as cnt
    FROM payments_log
    GROUP BY payment_id
    HAVING COUNT(*) > 1
) duplicates;
```

Expected: All queries should return 0 rows.

