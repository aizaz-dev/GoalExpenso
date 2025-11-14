-- ✅ SOLUTION: Populate your users table
-- Run this in Supabase SQL Editor

-- Step 1: Check if you have users in auth.users
SELECT 
    id,
    email,
    raw_user_meta_data->>'full_name' as full_name,
    created_at
FROM auth.users;

-- Step 2: Copy authenticated users to your custom users table
-- This will create entries in your users table for all authenticated users
INSERT INTO users (auth_id, email, full_name, currency_code, country)
SELECT 
    id as auth_id,
    email,
    COALESCE(raw_user_meta_data->>'full_name', email) as full_name,
    'PKR' as currency_code,
    'Pakistan' as country
FROM auth.users
WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE users.auth_id = auth.users.id
);

-- Step 3: Verify users were added
SELECT * FROM users;

-- 🎯 Alternative: Add a single test user manually
-- Use this if you don't have any authenticated users yet
INSERT INTO users (email, full_name, currency_code, country)
VALUES ('test@goalexpenso.com', 'Test User', 'PKR', 'Pakistan');

-- Step 4: Verify the count
SELECT COUNT(*) as total_users FROM users;




