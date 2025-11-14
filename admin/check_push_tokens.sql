-- Check Push Token Status for All Users

-- 1. Simple overview
SELECT 
  full_name,
  email,
  CASE 
    WHEN push_token IS NOT NULL THEN '✅ Has Token'
    ELSE '❌ No Token'
  END as push_status
FROM users
ORDER BY full_name;

-- 2. Detailed view with token preview
SELECT 
  full_name,
  email,
  CASE 
    WHEN push_token IS NOT NULL THEN '📱 Enabled'
    ELSE '🔕 Disabled'
  END as status,
  CASE 
    WHEN push_token IS NOT NULL THEN LEFT(push_token, 40) || '...'
    ELSE 'No token'
  END as token_preview,
  created_at,
  updated_at
FROM users
ORDER BY 
  CASE WHEN push_token IS NOT NULL THEN 0 ELSE 1 END,
  full_name;

-- 3. Statistics
SELECT 
  COUNT(*) as total_users,
  COUNT(push_token) as users_with_tokens,
  COUNT(*) - COUNT(push_token) as users_without_tokens,
  ROUND(COUNT(push_token)::numeric / COUNT(*)::numeric * 100, 2) as percentage_with_tokens
FROM users;

-- 4. Find specific user
SELECT 
  full_name,
  email,
  push_token,
  created_at
FROM users
WHERE email = 'YOUR_EMAIL@example.com';

-- 5. Update a user's token (TESTING ONLY - normally auto-generated)
-- UPDATE users 
-- SET push_token = 'ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]'
-- WHERE email = 'test@example.com';




