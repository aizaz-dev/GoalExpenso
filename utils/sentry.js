import * as Sentry from '@sentry/react-native';
import Constants from 'expo-constants';

// Initialize Sentry
export const initSentry = () => {
  Sentry.init({
    dsn: process.env.EXPO_PUBLIC_SENTRY_DSN || '', // Add your Sentry DSN
    enableInExpoDevelopment: false,
    debug: __DEV__,
    environment: __DEV__ ? 'development' : 'production',
    tracesSampleRate: 1.0, // Adjust in production (0.2 = 20%)
    integrations: [
      new Sentry.ReactNativeTracing({
        tracingOrigins: ['localhost', /^\//],
        routingInstrumentation: new Sentry.ReactNavigationInstrumentation(),
      }),
    ],
    beforeSend(event, hint) {
      // Filter out sensitive data
      if (event.request) {
        delete event.request.cookies;
      }
      
      // Don't send events in development unless explicitly enabled
      if (__DEV__ && !process.env.EXPO_PUBLIC_SENTRY_DEBUG) {
        return null;
      }
      
      return event;
    },
  });
};

// Custom error logger
export const logError = (error, context = {}) => {
  if (__DEV__) {
    console.error('Error:', error, 'Context:', context);
  }
  
  Sentry.captureException(error, {
    contexts: {
      custom: context,
    },
  });
};

// Log user context
export const setUserContext = (user) => {
  if (user) {
    Sentry.setUser({
      id: user.id,
      email: user.email,
      username: user.full_name || user.username,
    });
  } else {
    Sentry.setUser(null);
  }
};

// Add breadcrumb for tracking user actions
export const addBreadcrumb = (message, category = 'user-action', level = 'info', data = {}) => {
  Sentry.addBreadcrumb({
    message,
    category,
    level,
    data,
  });
};

// Wrap async functions with error tracking
export const trackAsync = async (fn, context = {}) => {
  try {
    return await fn();
  } catch (error) {
    logError(error, context);
    throw error;
  }
};

export default Sentry;

