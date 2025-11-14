import '@testing-library/react-native/extend-expect';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock Expo modules
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    canGoBack: jest.fn(() => true),
  }),
  useLocalSearchParams: () => ({}),
  Stack: {
    Screen: 'Stack.Screen',
  },
  Tabs: {
    Screen: 'Tabs.Screen',
  },
}));

jest.mock('expo-splash-screen', () => ({
  preventAutoHideAsync: jest.fn(),
  hideAsync: jest.fn(),
}));

jest.mock('expo-constants', () => ({
  default: {
    expoConfig: {
      extra: {
        eas: {
          projectId: 'test-project-id',
        },
      },
    },
  },
}));

jest.mock('expo-device', () => ({
  isDevice: true,
}));

jest.mock('expo-notifications', () => ({
  getPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted' })),
  requestPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted' })),
  getExpoPushTokenAsync: jest.fn(() => Promise.resolve({ data: 'ExponentPushToken[test]' })),
  setNotificationHandler: jest.fn(),
  addNotificationReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
  addNotificationResponseReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
  scheduleNotificationAsync: jest.fn(),
}));

// Mock Supabase
jest.mock('./lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: jest.fn(() => Promise.resolve({ data: { session: null }, error: null })),
      onAuthStateChange: jest.fn(() => ({
        data: { subscription: { unsubscribe: jest.fn() } },
      })),
      signUp: jest.fn(),
      signInWithPassword: jest.fn(),
      signOut: jest.fn(),
      resetPasswordForEmail: jest.fn(),
    },
    from: jest.fn(() => ({
      select: jest.fn().mockReturnThis(),
      insert: jest.fn().mockReturnThis(),
      update: jest.fn().mockReturnThis(),
      delete: jest.fn().mockReturnThis(),
      eq: jest.fn().mockReturnThis(),
      single: jest.fn(() => Promise.resolve({ data: null, error: null })),
      order: jest.fn().mockReturnThis(),
    })),
    channel: jest.fn(() => ({
      on: jest.fn().mockReturnThis(),
      subscribe: jest.fn(),
    })),
  },
}));

// Mock Sentry
jest.mock('./utils/sentry', () => ({
  initSentry: jest.fn(),
  logError: jest.fn(),
  setUserContext: jest.fn(),
  addBreadcrumb: jest.fn(),
  trackAsync: jest.fn((fn) => fn()),
}));

// Mock Analytics
jest.mock('./utils/analytics', () => ({
  initAnalytics: jest.fn(),
  trackEvent: jest.fn(),
  identifyUser: jest.fn(),
  trackScreen: jest.fn(),
  trackGroup: jest.fn(),
  resetAnalytics: jest.fn(),
  Analytics: {
    signUp: jest.fn(),
    signIn: jest.fn(),
    signOut: jest.fn(),
    goalCreated: jest.fn(),
    goalUpdated: jest.fn(),
    goalDeleted: jest.fn(),
    goalCompleted: jest.fn(),
    contributionAdded: jest.fn(),
    transactionCreated: jest.fn(),
    budgetCreated: jest.fn(),
    budgetExceeded: jest.fn(),
    notificationReceived: jest.fn(),
    notificationOpened: jest.fn(),
    appOpened: jest.fn(),
    appBackgrounded: jest.fn(),
    themeChanged: jest.fn(),
    currencyChanged: jest.fn(),
    viewHome: jest.fn(),
    viewGoalDetail: jest.fn(),
    viewStats: jest.fn(),
    viewWallet: jest.fn(),
    viewSettings: jest.fn(),
    viewNotifications: jest.fn(),
  },
}));

// Silence console warnings during tests
global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
};

