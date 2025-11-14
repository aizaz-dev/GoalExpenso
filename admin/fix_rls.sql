-- Fix RLS Policy for Admin Panel Access to Users Table
-- Run this in your Supabase SQL Editor

-- Option 1: Temporarily disable RLS on users table (Quick fix for testing)
-- WARNING: This allows anyone with your anon key to read all users
ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- OR

-- Option 2: Add a policy that allows anon role to read users (More secure)
-- First, enable RLS if it's not already enabled
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Then create a policy that allows reading
CREATE POLICY "Allow anon to read users for admin"
ON users
FOR SELECT
TO anon
USING (true);

-- If you want to be more restrictive, you could check for a specific condition
-- For example, only allow if authenticated:
CREATE POLICY "Allow authenticated to read users"
ON users
FOR SELECT
TO authenticated
USING (true);

-- Check current policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'users';




