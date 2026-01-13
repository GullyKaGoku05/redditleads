-- Create payments_log table for idempotency tracking
CREATE TABLE IF NOT EXISTS payments_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id VARCHAR(255) UNIQUE NOT NULL,
    user_id UUID NOT NULL,
    amount INTEGER,
    currency VARCHAR(10),
    status VARCHAR(50) NOT NULL,
    processed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for fast payment_id lookups
CREATE INDEX IF NOT EXISTS idx_payments_log_payment_id ON payments_log(payment_id);
CREATE INDEX IF NOT EXISTS idx_payments_log_user_id ON payments_log(user_id);

-- Add comment for documentation
COMMENT ON TABLE payments_log IS 'Tracks processed payments to prevent duplicate webhook processing (idempotency)';
COMMENT ON COLUMN payments_log.payment_id IS 'Unique payment ID from DodoPayments - ensures idempotency';
