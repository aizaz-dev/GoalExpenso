import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import Logger from "../utils/logger";

export default function Index() {
  const { user, loading } = useAuth();
  const { colors: COLORS } = useTheme();
  const router = useRouter();

  useEffect(() => {
    const checkOnboardingStatus = async () => {
      try {
        const hasCompletedOnboarding = await AsyncStorage.getItem('@onboarding_completed');
        
        if (!loading) {
          if (user) {
            // User is authenticated, go to main app
            Logger.info('Authenticated user accessing app', { userId: user.id });
            router.replace('/(tabs)');
          } else if (hasCompletedOnboarding) {
            // Onboarding completed, go to login
            Logger.info('Returning user, showing login');
            router.replace('/auth/login');
          } else {
            // First time user, show splash then onboarding
            Logger.info('New user, showing splash');
            router.replace('/splash');
          }
        }
      } catch (error) {
        Logger.error('Error checking onboarding status', {}, error);
        // Fallback to splash on error
        router.replace('/splash');
      }
    };

    checkOnboardingStatus();
  }, [user, loading]);

  // Show loading indicator while checking auth status
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  // Fallback redirect
  return <Redirect href="/splash" />;
}


