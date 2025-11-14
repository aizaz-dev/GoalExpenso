import { createClient } from '@segment/analytics-react-native';
import Logger from './logger';

// Initialize Segment client
let analytics = null;

export const initAnalytics = async () => {
  try {
    const writeKey = process.env.EXPO_PUBLIC_SEGMENT_WRITE_KEY;
    
    if (!writeKey) {
      Logger.warn('Segment write key not found, analytics disabled');
      return null;
    }

    analytics = createClient({
      writeKey,
      trackAppLifecycleEvents: true,
      trackDeepLinks: true,
      debug: __DEV__,
    });

    Logger.info('Analytics initialized successfully');
    return analytics;
  } catch (error) {
    Logger.error('Failed to initialize analytics', {}, error);
    return null;
  }
};

// Track events
export const trackEvent = async (eventName, properties = {}) => {
  try {
    if (!analytics) {
      if (__DEV__) {
        console.log('📊 Analytics Event:', eventName, properties);
      }
      return;
    }
    
    await analytics.track(eventName, properties);
    Logger.info('Event tracked', { eventName, properties });
  } catch (error) {
    Logger.error('Error tracking event', { eventName }, error);
  }
};

// Identify user
export const identifyUser = async (userId, traits = {}) => {
  try {
    if (!analytics) {
      if (__DEV__) {
        console.log('📊 Analytics Identify:', userId, traits);
      }
      return;
    }
    
    await analytics.identify(userId, traits);
    Logger.info('User identified', { userId });
  } catch (error) {
    Logger.error('Error identifying user', { userId }, error);
  }
};

// Track screen views
export const trackScreen = async (screenName, properties = {}) => {
  try {
    if (!analytics) {
      if (__DEV__) {
        console.log('📊 Analytics Screen:', screenName, properties);
      }
      return;
    }
    
    await analytics.screen(screenName, properties);
    Logger.info('Screen tracked', { screenName, properties });
  } catch (error) {
    Logger.error('Error tracking screen', { screenName }, error);
  }
};

// Track group (for organizations/teams)
export const trackGroup = async (groupId, traits = {}) => {
  try {
    if (!analytics) {
      if (__DEV__) {
        console.log('📊 Analytics Group:', groupId, traits);
      }
      return;
    }
    
    await analytics.group(groupId, traits);
    Logger.info('Group tracked', { groupId });
  } catch (error) {
    Logger.error('Error tracking group', { groupId }, error);
  }
};

// Reset analytics (on logout)
export const resetAnalytics = async () => {
  try {
    if (!analytics) return;
    
    await analytics.reset();
    Logger.info('Analytics reset');
  } catch (error) {
    Logger.error('Error resetting analytics', {}, error);
  }
};

// Predefined event tracking functions for common actions
export const Analytics = {
  // Authentication events
  signUp: (method = 'email') => trackEvent('User Signed Up', { method }),
  signIn: (method = 'email') => trackEvent('User Signed In', { method }),
  signOut: () => trackEvent('User Signed Out'),
  
  // Goal events
  goalCreated: (goalData) => trackEvent('Goal Created', {
    goal_id: goalData.id,
    target_amount: goalData.target_amount,
    currency: goalData.currency_code,
    category: goalData.category,
  }),
  goalUpdated: (goalId) => trackEvent('Goal Updated', { goal_id: goalId }),
  goalDeleted: (goalId) => trackEvent('Goal Deleted', { goal_id: goalId }),
  goalCompleted: (goalData) => trackEvent('Goal Completed', {
    goal_id: goalData.id,
    target_amount: goalData.target_amount,
    days_to_complete: goalData.days_to_complete,
  }),
  
  // Contribution events
  contributionAdded: (amount, goalId, currency) => trackEvent('Contribution Added', {
    amount,
    goal_id: goalId,
    currency,
  }),
  
  // Transaction events
  transactionCreated: (type, amount, category) => trackEvent('Transaction Created', {
    type,
    amount,
    category,
  }),
  
  // Budget events
  budgetCreated: (budgetData) => trackEvent('Budget Created', {
    budget_id: budgetData.id,
    amount: budgetData.amount,
    category: budgetData.category,
  }),
  budgetExceeded: (budgetId, amount) => trackEvent('Budget Exceeded', {
    budget_id: budgetId,
    exceeded_by: amount,
  }),
  
  // Notification events
  notificationReceived: (type, priority) => trackEvent('Notification Received', {
    type,
    priority,
  }),
  notificationOpened: (notificationId, type) => trackEvent('Notification Opened', {
    notification_id: notificationId,
    type,
  }),
  
  // App events
  appOpened: () => trackEvent('App Opened'),
  appBackgrounded: () => trackEvent('App Backgrounded'),
  
  // Settings events
  themeChanged: (theme) => trackEvent('Theme Changed', { theme }),
  currencyChanged: (currency) => trackEvent('Currency Changed', { currency }),
  
  // Screen views
  viewHome: () => trackScreen('Home'),
  viewGoalDetail: (goalId) => trackScreen('Goal Detail', { goal_id: goalId }),
  viewStats: () => trackScreen('Stats'),
  viewWallet: () => trackScreen('Wallet'),
  viewSettings: () => trackScreen('Settings'),
  viewNotifications: () => trackScreen('Notifications'),
};

export default Analytics;

