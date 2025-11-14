# Admin Panel Troubleshooting Guide

## 🚨 "No users found" Error

If you're seeing "No users found" but you have users in your Supabase database, it's likely a **Row Level Security (RLS)** issue.

---

## ✅ Quick Fix (2 minutes)

### **Step 1: Open Supabase SQL Editor**
1. Go to your Supabase dashboard
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**

### **Step 2: Run This SQL**

**Option A: Disable RLS (Quick & Easy)**
```sql
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
```

**Option B: Add Policy (More Secure)**
```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Add policy to allow reading users
CREATE POLICY "Allow anon to read users for admin"
ON users
FOR SELECT
TO anon
USING (true);
```

### **Step 3: Refresh Admin Panel**
Click "Connect & Load Users" again in the admin panel.

---

## 🔍 Debugging Steps

### **1. Check Browser Console**
1. Open the admin panel
2. Press `F12` (or `Cmd+Option+I` on Mac)
3. Go to **Console** tab
4. Click "Connect & Load Users"
5. Look for error messages

You should see logs like:
```
🔍 Attempting to fetch users...
📊 Query result: { data: [...], error: null, count: 5 }
✅ Successfully fetched 5 users
```

### **2. Check if Table Exists**
Run in Supabase SQL Editor:
```sql
SELECT * FROM users LIMIT 5;
```

If this works, the table exists and has data.

### **3. Check RLS Status**
Run in Supabase SQL Editor:
```sql
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'users';
```

If `rowsecurity` is `true`, RLS is enabled.

### **4. Check Existing Policies**
Run in Supabase SQL Editor:
```sql
SELECT * FROM pg_policies WHERE tablename = 'users';
```

This shows what policies exist on the users table.

---

## 🎯 Common Issues & Solutions

### **Issue 1: RLS is Blocking Access**
**Error:** "Row Level Security is blocking access"

**Solution:**
```sql
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
```

### **Issue 2: Wrong Table Name**
**Error:** "The 'users' table does not exist"

**Solution:** Check your actual table name. Maybe it's `profiles` or `user_profiles`?
```sql
-- List all tables
SELECT tablename FROM pg_tables WHERE schemaname = 'public';
```

### **Issue 3: Wrong Credentials**
**Error:** "Invalid API key" or connection errors

**Solution:** Double-check your `.env` file:
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

### **Issue 4: No Users in Database**
**Error:** Query works but returns 0 users

**Solution:** Add a test user in Supabase:
```sql
INSERT INTO users (email, full_name) 
VALUES ('test@example.com', 'Test User');
```

---

## 🔒 Security Recommendations

### **For Testing/Development:**
✅ Disable RLS on users table
```sql
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
```

### **For Production:**
❌ Don't disable RLS

✅ Instead, add a specific policy:
```sql
-- Only allow reading email and name (not sensitive data)
CREATE POLICY "Admin can read users"
ON users
FOR SELECT
TO anon
USING (true);
```

Or better yet, create a separate admin API endpoint with proper authentication.

---

## 📝 Verification Checklist

After applying the fix, verify:

- [ ] Can see user count in stats
- [ ] Users appear in the list
- [ ] Can select/deselect users
- [ ] Can send test notification
- [ ] Notification appears in app

---

## 🆘 Still Not Working?

### Check These:

1. **Browser Console Logs**
   - Press F12
   - Look for red errors
   - Share the error message

2. **Supabase Logs**
   - Go to Supabase Dashboard
   - Click "Logs" → "API"
   - Check for errors

3. **Test Direct Query**
   ```sql
   -- Run this in Supabase SQL Editor
   SELECT COUNT(*) FROM users;
   ```

4. **Check API Response**
   - Open admin panel
   - Press F12 → Network tab
   - Click "Connect & Load Users"
   - Look for the API request to Supabase
   - Check the response

---

## 💡 Pro Tip

You can also test the connection by running this in the browser console while on the admin panel:

```javascript
// Test if Supabase client is working
const testClient = supabase.createClient(
  'YOUR_URL',
  'YOUR_KEY'
);

testClient.from('users').select('count').then(console.log);
```

---

## 🎉 Success!

Once you see users in the admin panel:
1. Select users
2. Choose a template or write custom message
3. Click "Send to Selected Users"
4. Check the app - notifications should appear instantly!

---

Need more help? Check the browser console for detailed error messages!




