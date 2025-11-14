-- Debug: Find all tables and check for user data
-- Run these queries ONE BY ONE in Supabase SQL Editor to find your users

-- 1. List all tables in your database
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- 2. Check if 'users' table has any data
SELECT COUNT(*) as user_count FROM users;

-- 3. Show a sample of users table (if it has data)
SELECT * FROM users LIMIT 5;

-- 4. Check auth.users (Supabase's built-in auth table)
SELECT id, email, created_at FROM auth.users LIMIT 5;

-- 5. Check if there's a 'profiles' table
SELECT COUNT(*) as profile_count FROM profiles;
-- If error "relation does not exist", skip this

-- 6. Show structure of users table
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'users' 
ORDER BY ordinal_position;

-- 7. Check if users table references auth.users
SELECT * FROM users WHERE auth_id IS NOT NULL LIMIT 5;




