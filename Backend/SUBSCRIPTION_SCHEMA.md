# Subscription Database Schema

## Table: `subscriptions`

This table stores user subscription information for the Leaad app.

### Columns:

| Column | Type | Description | Default |
|--------|------|-------------|---------|
| `id` | UUID | Primary key | Auto-generated |
| `user_id` | UUID | Foreign key to Supabase auth.users | Required |
| `is_paid` | BOOLEAN | Whether user has paid subscription | `false` |
| `purchase_date` | TIMESTAMP | When subscription was purchased | `NULL` |
| `expiry_date` | TIMESTAMP | When subscription expires | `NULL` |
| `has_auto_generated_leads` | BOOLEAN | Whether initial leads have been auto-generated | `false` |
| `created_at` | TIMESTAMP | When record was created | Auto-generated |
| `updated_at` | TIMESTAMP | When record was last updated | Auto-generated |

### Indexes:
- Primary key on `id`
- Unique index on `user_id`

### Business Logic:

1. **New User Signup**: 
   - `is_paid = false`
   - `purchase_date = NULL`
   - `expiry_date = NULL`
   - User gets 3-day free trial (handled in frontend)

2. **Paid Subscription**:
   - `is_paid = true`
   - `purchase_date = current_timestamp`
   - `expiry_date = current_timestamp + 30 days`

3. **Subscription Check**:
   - If `is_paid = false` → Free user
   - If `is_paid = true` AND `expiry_date > now()` → Active paid user
   - If `is_paid = true` AND `expiry_date <= now()` → Expired subscription

### API Endpoints:

- `GET /subscription-status` - Get current subscription status
- `POST /create-subscription` - Create subscription record (free trial)
- `POST /upgrade-subscription` - Upgrade to paid subscription

### Usage Example:

```python
from src.utils.subscription import get_user_subscription_status

# Check if user has active subscription
status = get_user_subscription_status(user_id)
if status['is_paid']:
    # User has active paid subscription
    allow_premium_features()
else:
    # User is on free trial or expired
    limit_features()
```
