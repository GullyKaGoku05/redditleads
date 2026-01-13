-- ========================================
-- ENABLE RLS ON PAYMENTS_LOG TABLE
-- ========================================

-- Step 1: Enable Row Level Security
ALTER TABLE payments_log ENABLE ROW LEVEL SECURITY;

-- Step 2: Create policy for SERVICE ROLE access only
-- This allows ONLY your backend (with SERVICE_ROLE_KEY) to access payments_log
-- Regular users (with ANON_KEY) CANNOT access this table

CREATE POLICY "Service role can manage all payments"
ON payments_log
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- Step 3: Explicitly DENY public access
-- This ensures no one can access via the public API

CREATE POLICY "Public cannot access payments"
ON payments_log
FOR ALL
TO public
USING (false);

-- ========================================
-- VERIFICATION QUERY
-- ========================================
-- Run this after to confirm RLS is enabled:

SELECT 
    tablename,
    rowsecurity as rls_enabled
FROM pg_tables
WHERE schemaname = 'public' 
  AND tablename = 'payments_log';

-- Expected result: rls_enabled = true

-- ========================================
-- CHECK POLICIES
-- ========================================
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual
FROM pg_policies
WHERE tablename = 'payments_log';

-- Expected result: Should show 2 policies
-- 1. Service role can manage all payments
-- 2. Public cannot access payments

