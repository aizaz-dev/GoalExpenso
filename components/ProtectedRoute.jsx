/**
 * Protected Route Component
 * Ensures user is authenticated before accessing certain screens
 */

import { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { COLORS } from '../constants/theme';
import Logger from '../utils/logger';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === 'auth';
    const inOnboarding = segments[0] === 'onboarding';
    const inSplash = segments[0] === 'splash';

    if (!user && !inAuthGroup && !inOnboarding && !inSplash) {
      // User is not authenticated and trying to access protected route
      Logger.warn('Unauthorized access attempt', { segments });
      router.replace('/auth/login');
    } else if (user && (inAuthGroup || inOnboarding)) {
      // User is authenticated but on auth/onboarding screens
      Logger.info('Authenticated user redirected to main app');
      router.replace('/(tabs)');
    }
  }, [user, loading, segments]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return children;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});




