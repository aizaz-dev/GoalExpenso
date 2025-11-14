# 🎯 GoalExpenso Admin Panel

A simple HTML-based admin panel to send notifications to GoalExpenso app users.

## 🚀 Getting Started

### Method 1: Open Directly (Easiest)

1. Navigate to the `admin` folder
2. Double-click `index.html`
3. It will open in your default browser
4. Done! ✅

### Method 2: Local Server (Recommended)

```bash
# Navigate to admin folder
cd admin

# Option A: Using Python
python3 -m http.server 8000

# Option B: Using Node.js (if you have http-server installed)
npx http-server -p 8000

# Option C: Using PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

---

## 📋 Setup Instructions

### 1. Get Your Supabase Credentials

1. Go to your Supabase project dashboard
2. Click on **Settings** → **API**
3. Copy:
   - **Project URL** (e.g., `https://xxx.supabase.co`)
   - **anon public key** (starts with `eyJ...`)

### 2. Configure Admin Panel

1. Open the admin panel in your browser
2. Enter your **Supabase URL**
3. Enter your **Supabase Anon Key**
4. Click **"Connect & Load Users"**
5. Users will appear in the list! ✅

**Note**: Your credentials are saved in browser's localStorage for convenience.

---

## 🎨 Features

### ✅ User Management
- View all registered users
- Select individual users or all users
- See user names, emails, and avatars
- **Push notification status** (📱 = enabled, 🔕 = no token)
- Real-time user count display

### 📨 Send Notifications
- **Dual delivery system**:
  - 📥 In-app notifications (always delivered)
  - 📱 Push notifications (if user has enabled)
  
- **6 notification types**:
  - 🎯 Goal Update
  - 💰 Budget Alert
  - 💳 Transaction
  - 🔔 Reminder
  - ⚙️ System
  - 🏆 Achievement

- **3 priority levels**:
  - 🔴 High (red badge in app)
  - 🟠 Medium (orange badge)
  - 🟢 Low (no badge)

- **Quick Templates**: Pre-made messages for common scenarios
- **Custom Messages**: Write your own title and message
- **Bulk Send**: Send to multiple users at once
- **Real push notifications**: Delivered via Expo's push service

### 📊 Statistics
- Total users count
- Selected users count
- Notifications sent counter
- Push notification delivery status

---

## 🎯 How to Send a Notification

### Quick Method (Using Templates):

1. Click on any template card (e.g., "Goal Progress")
2. Template fills the form automatically
3. Select users to send to
4. Click "Send to Selected Users"
5. Done! 🎉

### Custom Method:

1. Select notification type (Goal Update, Reminder, etc.)
2. Choose priority (High, Medium, Low)
3. Enter title (e.g., "You're doing great!")
4. Write message
5. Select users
6. Click "Send to Selected Users"

### Send to Everyone:

1. Fill in the notification form
2. Click **"Send to All Users"** button
3. Confirm the action
4. All users receive the notification instantly!

---

## 📱 Real-Time Delivery

### In-App Notifications:
- Appear **instantly** in the app (if users are online)
- Badge count updates automatically
- Uses Supabase real-time subscriptions

### Push Notifications (NEW! 🔔):
- Sent via **Expo Push Notification Service**
- Appear at **top of screen** with sound/vibration
- Work even when **app is closed**
- Show on **lock screen**
- **Badge count** on app icon
- Only sent to users with push tokens (📱 icon in user list)

### Delivery Status:
After sending, you'll see:
- ✅ "Successfully sent X notification(s)!"
- 📱 "X push notification(s) delivered!"
- Shows separate counts for database and push notifications

### Why some users don't get push notifications:
- User hasn't logged in since push notification feature was added
- User denied notification permissions
- User is on simulator/emulator (push doesn't work there)
- User's push token expired or invalid

---

## 🔒 Security Notes

### ⚠️ Important:
- **Never share your Supabase credentials publicly**
- This admin panel uses the **anon key** (safe for client-side)
- For production, consider:
  - Using service role key in backend
  - Adding Row Level Security (RLS)
  - Creating admin authentication
  - Rate limiting

### Current Security:
- RLS policies on notifications table allow inserts for authenticated users
- Anon key has limited permissions
- Users can only see their own notifications

---

## 🎨 Quick Templates Included

### 1. 🎯 Goal Progress (High Priority)
Motivate users with their goal completion status

### 2. 📅 Savings Reminder (Medium Priority)
Remind users to add to their savings

### 3. 🏆 Achievement (High Priority)
Celebrate user milestones

### 4. 🔔 App Update (Low Priority)
Announce new features or updates

---

## 🐛 Troubleshooting

### Can't load users?
- Check your Supabase URL and key are correct
- Ensure the `users` table exists
- Check browser console for errors

### Notifications not appearing?
- Verify users are logged in to the app
- Check browser console for errors
- Ensure `notifications` table exists
- Try sending to yourself first

### Stats not updating?
- Refresh the page
- Reconnect to Supabase

---

## 🎯 Example Use Cases

### 1. Monthly Progress Update
```
Type: Goal Update
Priority: High
Title: 🎉 Monthly Progress Report
Message: Great job this month! You've made significant progress on your goals. Keep it up!
```

### 2. Savings Reminder
```
Type: Reminder
Priority: Medium
Title: 📅 Time to Save
Message: Don't forget to add to your emergency fund this month!
```

### 3. New Feature Announcement
```
Type: System
Priority: Low
Title: 🚀 New Features Available
Message: Check out our new budgeting tools in the Wallet section!
```

### 4. Achievement Celebration
```
Type: Achievement
Priority: High
Title: 🏆 Milestone Reached!
Message: Congratulations! You've saved ₨100,000 total across all your goals!
```

---

## 📂 File Structure

```
admin/
├── index.html      # Main HTML interface
├── script.js       # JavaScript functionality
└── README.md       # This file
```

---

## 🚀 Advanced Usage

### Send Custom Bulk Notifications

You can modify `script.js` to add custom logic, such as:
- Sending different messages based on user data
- Filtering users by criteria
- Scheduling notifications
- Adding custom templates

### Integration with Backend

For production, consider:
1. Creating a backend API endpoint
2. Using service role key server-side
3. Adding admin authentication
4. Implementing rate limiting
5. Adding notification scheduling

---

## 💡 Tips

- **Test first**: Send to yourself before sending to all users
- **Use templates**: They're professionally written and tested
- **Check priority**: High priority shows red badges in app
- **Be concise**: Keep titles short and messages clear
- **Personalize**: Mention specific achievements when possible

---

## 🎉 That's It!

You now have a simple, beautiful admin panel to communicate with your users. Use it wisely and keep your users engaged! 🚀

For questions or issues, check the browser console for error messages.

Happy notifying! 📢

