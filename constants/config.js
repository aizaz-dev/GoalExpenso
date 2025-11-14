/**
 * Application Configuration
 * Environment-specific and global app settings
 */

const ENV = process.env.NODE_ENV || 'development';

export const Config = {
  // App Info
  APP_NAME: 'GoalExpenso',
  APP_VERSION: '1.0.0',
  APP_BUILD: '1',
  
  // Environment
  ENV,
  IS_DEV: ENV === 'development',
  IS_PROD: ENV === 'production',
  
  // Supabase
  SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  
  // API Configuration
  API_TIMEOUT: 30000, // 30 seconds
  MAX_RETRY_ATTEMPTS: 3,
  
  // Authentication
  AUTH: {
    MIN_PASSWORD_LENGTH: 6,
    MAX_PASSWORD_LENGTH: 128,
    SESSION_TIMEOUT: 3600000, // 1 hour in milliseconds
    REMEMBER_ME_DURATION: 2592000000, // 30 days
  },
  
  // Validation
  VALIDATION: {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE_REGEX: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
    MIN_NAME_LENGTH: 2,
    MAX_NAME_LENGTH: 100,
  },
  
  // Goals
  GOALS: {
    MIN_AMOUNT: 1,
    MAX_AMOUNT: 1000000000,
    DEFAULT_CURRENCY: 'PKR',
    SUPPORTED_CURRENCIES: ['PKR', 'USD', 'EUR', 'GBP', 'AED'],
  },
  
  // Pagination
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 20,
    MAX_PAGE_SIZE: 100,
  },
  
  // Storage Keys
  STORAGE_KEYS: {
    AUTH_TOKEN: '@auth_token',
    USER_DATA: '@user_data',
    ONBOARDING_COMPLETED: '@onboarding_completed',
    THEME_PREFERENCE: '@theme_preference',
    LANGUAGE_PREFERENCE: '@language_preference',
  },
  
  // Feature Flags
  FEATURES: {
    SOCIAL_LOGIN: false,
    BIOMETRIC_AUTH: false,
    DARK_MODE: false,
    MULTI_CURRENCY: true,
    ANALYTICS: __DEV__ ? false : true,
  },
  
  // Deep Linking
  DEEP_LINK_SCHEME: 'goalexpenso://',
  
  // Error Messages
  ERRORS: {
    NETWORK: 'Network connection error. Please check your internet connection.',
    TIMEOUT: 'Request timeout. Please try again.',
    UNKNOWN: 'An unexpected error occurred. Please try again.',
    UNAUTHORIZED: 'Your session has expired. Please login again.',
    SERVER_ERROR: 'Server error. Please try again later.',
  },
};

// Validate required environment variables
export const validateConfig = () => {
  const required = [
    'SUPABASE_URL',
    'SUPABASE_ANON_KEY',
  ];
  
  const missing = required.filter(key => !Config[key]);
  
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
      'Please check your .env file.'
    );
  }
  
  return true;
};

export default Config;




