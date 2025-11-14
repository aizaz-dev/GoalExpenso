# 🚀 GoalExpenso - Complete Setup Guide

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Initial Setup](#initial-setup)
3. [Supabase Configuration](#supabase-configuration)
4. [Sentry Setup](#sentry-setup)
5. [Segment Setup](#segment-setup)
6. [GitHub Actions Setup](#github-actions-setup)
7. [EAS Build Setup](#eas-build-setup)
8. [Testing](#testing)
9. [Running the App](#running-the-app)
10. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required
- ✅ Node.js 18+ or 20+
- ✅ npm or yarn
- ✅ Git
- ✅ Expo account (free at expo.dev)
- ✅ Supabase account (free at supabase.com)

### Optional (for production)
- Apple Developer Account ($99/year) - for iOS App Store
- Google Play Developer Account ($25 one-time) - for Android Play Store
- Sentry account (free tier available)
- Segment account (free tier available)

---

## Initial Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/GoalExpenso.git
cd GoalExpenso
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React Native core
- Expo SDK
- Supabase client
- Sentry SDK
- Segment SDK
- Testing libraries
- And more...

### 3. Create Environment File

```bash
# Create .env file
touch .env
```

Add the following to `.env`:

```env
# Supabase (Required)
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Sentry (Optional but recommended)
EXPO_PUBLIC_SENTRY_DSN=
EXPO_PUBLIC_SENTRY_DEBUG=false

# Segment (Optional but recommended)
EXPO_PUBLIC_SEGMENT_WRITE_KEY=

# Environment
EXPO_PUBLIC_ENV=development
```

---

## Supabase Configuration

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Create a new organization (if needed)
4. Click "New Project"
5. Fill in:
   - Name: `GoalExpenso`
   - Database Password: (generate strong password)
   - Region: (closest to your users)
6. Click "Create new project"
7. Wait 2-3 minutes for setup

### 2. Get API Credentials

1. In your Supabase project, go to **Settings** → **API**
2. Copy:
   - **Project URL** → `EXPO_PUBLIC_SUPABASE_URL`
   - **anon public** key → `EXPO_PUBLIC_SUPABASE_ANON_KEY`
3. Add to `.env` file

### 3. Run Database Migrations

The database schema is already set up if you've been following along. If not, you'll need to create the tables:

1. Go to **SQL Editor** in Supabase
2. Run the SQL scripts to create:
   - `users` table
   - `goals` table
   - `goal_contributions` table
   - `accounts` table
   - `categories` table
   - `transactions` table
   - `budgets` table
   - `notifications` table

### 4. Enable Row Level Security (RLS)

RLS is already configured in the SQL scripts. Verify by:

1. Go to **Authentication** → **Policies**
2. Check that policies exist for all tables
3. Test by signing up a user

---

## Sentry Setup (Optional but Recommended)

### 1. Create Sentry Account

1. Go to [sentry.io](https://sentry.io)
2. Click "Get Started"
3. Sign up (free tier available)

### 2. Create Project

1. Click "Create Project"
2. Select **React Native**
3. Set alert frequency (default is fine)
4. Name your project: `GoalExpenso`
5. Click "Create Project"

### 3. Get DSN

1. After project creation, you'll see setup instructions
2. Copy the **DSN** (looks like: `https://abc123@sentry.io/456789`)
3. Add to `.env`:
   ```env
   EXPO_PUBLIC_SENTRY_DSN=https://abc123@sentry.io/456789
   ```

### 4. Test Error Tracking

```javascript
// In any component, trigger a test error:
import { logError } from '../utils/sentry';
logError(new Error('Test error'), { test: true });
```

Check Sentry dashboard to see the error appear.

---

## Segment Setup (Optional but Recommended)

### 1. Create Segment Account

1. Go to [segment.com](https://segment.com)
2. Click "Get Started Free"
3. Sign up (free tier: 1,000 users/month)

### 2. Create Source

1. Click "Add Source"
2. Search for **React Native**
3. Click "Add Source"
4. Name it: `GoalExpenso Mobile`
5. Click "Add Source"

### 3. Get Write Key

1. In your source, go to **Settings** → **API Keys**
2. Copy the **Write Key**
3. Add to `.env`:
   ```env
   EXPO_PUBLIC_SEGMENT_WRITE_KEY=your_write_key_here
   ```

### 4. Connect Destinations (Optional)

Connect Segment to other tools:

1. Click "Add Destination"
2. Popular choices:
   - Google Analytics
   - Mixpanel
   - Amplitude
   - Facebook Pixel
   - Intercom
3. Follow setup for each destination

### 5. Test Analytics

```javascript
// In any component:
import { Analytics } from '../utils/analytics';
Analytics.signIn('email');
```

Check Segment dashboard → Debugger to see events.

---

## GitHub Actions Setup

### 1. Push to GitHub

```bash
git remote add origin https://github.com/yourusername/GoalExpenso.git
git push -u origin main
```

### 2. Add Secrets

1. Go to your GitHub repository
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click "New repository secret"
4. Add:

**EXPO_TOKEN:**
```bash
# Get your Expo token
npx expo login
npx expo whoami --token
```
Copy the token and add as `EXPO_TOKEN`

**CODECOV_TOKEN (Optional):**
1. Go to [codecov.io](https://codecov.io)
2. Sign in with GitHub
3. Add your repository
4. Copy the token
5. Add as `CODECOV_TOKEN`

### 3. Verify Workflows

1. Push a commit to `main` branch
2. Go to **Actions** tab
3. You should see:
   - ✅ Test workflow running
   - ✅ Tests passing
   - ✅ Coverage uploaded

---

## EAS Build Setup

### 1. Install EAS CLI

```bash
npm install -g eas-cli
```

### 2. Login to Expo

```bash
eas login
```

Enter your Expo credentials.

### 3. Configure EAS

```bash
eas build:configure
```

This creates `eas.json` (already exists in your project).

### 4. Update Bundle Identifiers

Edit `eas.json`:

```json
{
  "build": {
    "production": {
      "ios": {
        "bundleIdentifier": "com.yourcompany.goalexpenso"
      },
      "android": {
        "package": "com.yourcompany.goalexpenso"
      }
    }
  }
}
```

### 5. Build Development Version

```bash
# iOS
eas build --profile development --platform ios

# Android
eas build --profile development --platform android

# Both
eas build --profile development --platform all
```

Wait 10-20 minutes for build to complete.

### 6. Install on Device

1. When build completes, you'll get a URL
2. Open URL on your phone
3. Tap "Install"
4. (iOS) Trust developer certificate:
   - Settings → General → VPN & Device Management
   - Trust the certificate
5. Open the app!

---

## Testing

### Run Tests

```bash
# Run all tests
npm test

# Watch mode (re-runs on file changes)
npm run test:watch

# Coverage report
npm run test:coverage
```

### Test Coverage

Current coverage:
- Format utilities: 100%
- ProgressCircle component: 100%

Goal: 80%+ coverage

### Add More Tests

Create test files in `__tests__/`:

```javascript
// __tests__/components/GoalCard.test.js
import { render } from '@testing-library/react-native';
import GoalCard from '../../components/GoalCard';

describe('GoalCard', () => {
  it('renders goal name', () => {
    const { getByText } = render(
      <GoalCard goal={{ name: 'Save for vacation' }} />
    );
    expect(getByText('Save for vacation')).toBeTruthy();
  });
});
```

---

## Running the App

### Development Mode

```bash
# Start Expo dev server
npm start

# Or with cache clearing
npm start -- --clear
```

### Run on Specific Platform

```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Web Browser
npm run web
```

### Scan QR Code

1. Install **Expo Go** app on your phone
2. Scan QR code from terminal
3. App loads on your phone

---

## Troubleshooting

### Common Issues

#### 1. "Cannot find module" errors

```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm start -- --clear
```

#### 2. Metro bundler issues

```bash
# Reset Metro bundler
npx react-native start --reset-cache
```

#### 3. iOS build fails

```bash
# Clean iOS build
cd ios
pod install
cd ..
npm run ios
```

#### 4. Android build fails

```bash
# Clean Android build
cd android
./gradlew clean
cd ..
npm run android
```

#### 5. Supabase connection fails

- Check `.env` file exists
- Verify `EXPO_PUBLIC_SUPABASE_URL` is correct
- Verify `EXPO_PUBLIC_SUPABASE_ANON_KEY` is correct
- Restart dev server after changing `.env`

#### 6. Tests fail

```bash
# Update snapshots
npm test -- -u

# Run specific test
npm test -- GoalCard.test.js
```

#### 7. EAS build fails

```bash
# Check EAS status
eas build:list

# View build logs
eas build:view [build-id]

# Clean and retry
eas build:clean
eas build --profile development --platform ios
```

---

## Environment Variables Reference

### Required

```env
EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Optional (but recommended)

```env
EXPO_PUBLIC_SENTRY_DSN=https://abc123@sentry.io/456789
EXPO_PUBLIC_SEGMENT_WRITE_KEY=abcdef123456
EXPO_PUBLIC_SENTRY_DEBUG=false
EXPO_PUBLIC_ENV=development
```

---

## Verification Checklist

### ✅ Basic Setup
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created
- [ ] Supabase credentials added
- [ ] App starts (`npm start`)
- [ ] Can sign up/sign in

### ✅ Enterprise Features
- [ ] Sentry DSN added
- [ ] Test error appears in Sentry
- [ ] Segment write key added
- [ ] Test event appears in Segment
- [ ] Tests pass (`npm test`)
- [ ] GitHub Actions running
- [ ] EAS build successful

### ✅ Functionality
- [ ] Can create goals
- [ ] Can add contributions
- [ ] Notifications work
- [ ] Dark mode works
- [ ] Language switching works
- [ ] Push notifications work

---

## Next Steps

After setup is complete:

1. **Test thoroughly** on both iOS and Android
2. **Add more tests** to increase coverage
3. **Customize branding** (colors, logo, name)
4. **Add screenshots** for app stores
5. **Write app description** for stores
6. **Build production version** with EAS
7. **Submit to App Store** (iOS)
8. **Submit to Play Store** (Android)
9. **Monitor** Sentry for errors
10. **Analyze** Segment for user behavior

---

## Support

### Documentation
- [Enterprise Features](ENTERPRISE_FEATURES_IMPLEMENTED.md)
- [Production Testing](TESTING_IN_PRODUCTION.md)
- [Enterprise Readiness](ENTERPRISE_READINESS.md)

### External Resources
- Expo Docs: https://docs.expo.dev/
- Supabase Docs: https://supabase.com/docs
- Sentry Docs: https://docs.sentry.io/
- Segment Docs: https://segment.com/docs/

### Community
- Expo Discord: https://chat.expo.dev/
- Supabase Discord: https://discord.supabase.com/
- React Native Discord: https://www.reactiverse.dev/

---

**Happy Coding! 🚀**

