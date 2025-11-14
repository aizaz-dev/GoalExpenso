import { Stack, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useRef } from "react";
import ErrorBoundary from "../components/ErrorBoundary";
import { validateConfig } from "../constants/config";
import { AuthProvider } from "../contexts/AuthContext";
import { ThemeProvider } from "../contexts/ThemeContext";
import { initAnalytics } from "../utils/analytics";
import FeatureFlags from "../utils/featureFlags";
import I18n from "../utils/i18n";
import Logger from "../utils/logger";
import * as PushNotifications from "../utils/pushNotifications";
import { initSentry } from "../utils/sentry";

// Initialize Sentry for error tracking
initSentry();

// Initialize Analytics
initAnalytics();

// Initialize Feature Flags
FeatureFlags.initialize();

// Initialize Internationalization
I18n.initialize();

// Keep the splash screen visible while we prepare the app
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    // Validate configuration on app start
    try {
      validateConfig();
      Logger.info('App configuration validated successfully');
    } catch (error) {
      Logger.error('App configuration validation failed', {}, error);
    }

    // Hide the native splash screen after a short delay
    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
    }, 1000);

    // Setup push notification listeners
    notificationListener.current = PushNotifications.addNotificationReceivedListener(notification => {
      Logger.info('Notification received in foreground', {
        title: notification.request.content.title,
        body: notification.request.content.body,
      });
    });

    responseListener.current = PushNotifications.addNotificationResponseReceivedListener(response => {
      const data = response.notification.request.content.data;
      Logger.info('Notification tapped', { data });
      
      // Navigate based on notification data
      if (data.notificationId) {
        router.push('/(tabs)/notifications');
      } else if (data.goalId) {
        router.push(`/goal/${data.goalId}`);
      }
    });

    return () => {
      clearTimeout(timer);
      if (notificationListener.current) {
        PushNotifications.addNotificationReceivedListener(notificationListener.current);
      }
      if (responseListener.current) {
        PushNotifications.addNotificationResponseReceivedListener(responseListener.current);
      }
    };
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <Stack 
            screenOptions={{ 
              headerShown: false,
              animation: "fade",
              animationDuration: 300,
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="splash/index" />
            
            {/* Unified Onboarding screen */}
            <Stack.Screen 
              name="onboarding/index"
              options={{
                animation: "slide_from_right",
              }}
            />

            {/* Auth screens */}
            <Stack.Screen 
              name="auth/login"
              options={{
                animation: "slide_from_right",
                presentation: "card",
              }}
            />
            <Stack.Screen 
              name="auth/signup"
              options={{
                animation: "slide_from_right",
                presentation: "card",
              }}
            />

            {/* Goal screens */}
            <Stack.Screen 
              name="goal/new"
              options={{
                animation: "slide_from_right",
              }}
            />
            <Stack.Screen 
              name="goal/[id]"
              options={{
                animation: "slide_from_right",
              }}
            />

            {/* Tabs (main app) */}
            <Stack.Screen name="(tabs)" />
          </Stack>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
