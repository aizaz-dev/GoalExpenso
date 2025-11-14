/**
 * Analytics Hook
 * Structure for tracking user events and screen views
 */

import { useEffect, useRef } from 'react';
import Config from '../constants/config';
import Logger from '../utils/logger';

class Analytics {
  constructor() {
    this.enabled = Config.FEATURES.ANALYTICS;
    this.userId = null;
  }

  setUserId(userId) {
    this.userId = userId;
    if (this.enabled) {
      Logger.info('Analytics: User ID set', { userId });
      // TODO: Set user ID in analytics service (Firebase, Mixpanel, etc.)
    }
  }

  clearUserId() {
    this.userId = null;
    if (this.enabled) {
      Logger.info('Analytics: User ID cleared');
      // TODO: Clear user ID in analytics service
    }
  }

  trackEvent(eventName, properties = {}) {
    if (!this.enabled) return;

    Logger.info('Analytics: Event tracked', { eventName, properties });
    // TODO: Send event to analytics service
    // Examples:
    // - Firebase: analytics().logEvent(eventName, properties)
    // - Mixpanel: mixpanel.track(eventName, properties)
  }

  trackScreenView(screenName, properties = {}) {
    if (!this.enabled) return;

    Logger.info('Analytics: Screen viewed', { screenName, properties });
    // TODO: Send screen view to analytics service
    // Examples:
    // - Firebase: analytics().logScreenView({ screen_name: screenName })
    // - Mixpanel: mixpanel.track('Screen View', { screen: screenName, ...properties })
  }

  // Predefined events for common actions
  trackLogin(method = 'email') {
    this.trackEvent('login', { method });
  }

  trackSignup(method = 'email') {
    this.trackEvent('signup', { method });
  }

  trackLogout() {
    this.trackEvent('logout');
  }

  trackGoalCreated(goalData) {
    this.trackEvent('goal_created', {
      target_amount: goalData.targetAmount,
      currency: goalData.currency,
    });
  }

  trackGoalCompleted(goalData) {
    this.trackEvent('goal_completed', {
      amount: goalData.amount,
      duration_days: goalData.durationDays,
    });
  }

  trackTransactionAdded(transactionData) {
    this.trackEvent('transaction_added', {
      amount: transactionData.amount,
      type: transactionData.type,
    });
  }
}

const analyticsInstance = new Analytics();

// Hook for tracking screen views
export const useAnalytics = () => {
  return analyticsInstance;
};

// Hook for tracking screen views automatically
export const useScreenTracking = (screenName) => {
  const analytics = useAnalytics();
  const tracked = useRef(false);

  useEffect(() => {
    if (!tracked.current) {
      analytics.trackScreenView(screenName);
      tracked.current = true;
    }
  }, [screenName]);
};

export default analyticsInstance;




