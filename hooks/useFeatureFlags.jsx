import { useEffect, useState } from 'react';
import FeatureFlags from '../utils/featureFlags';

/**
 * Hook to use feature flags in components
 * Automatically re-renders when flags change
 */
export const useFeatureFlags = () => {
  const [flags, setFlags] = useState(FeatureFlags.getAllFlags());

  useEffect(() => {
    // Subscribe to flag changes
    const unsubscribe = FeatureFlags.subscribe((newFlags) => {
      setFlags(newFlags);
    });

    // Cleanup subscription
    return unsubscribe;
  }, []);

  return {
    flags,
    isEnabled: (flagName) => FeatureFlags.isEnabled(flagName),
    setFlag: (flagName, value) => FeatureFlags.setFlag(flagName, value),
    setFlags: (newFlags) => FeatureFlags.setFlags(newFlags),
    resetToDefaults: () => FeatureFlags.resetToDefaults(),
    
    // Convenience getters
    enableGoals: FeatureFlags.enableGoals,
    enableTransactions: FeatureFlags.enableTransactions,
    enableBudgets: FeatureFlags.enableBudgets,
    enableNotifications: FeatureFlags.enableNotifications,
    enableAdvancedAnalytics: FeatureFlags.enableAdvancedAnalytics,
    enableSocialSharing: FeatureFlags.enableSocialSharing,
    enableGoalCollaboration: FeatureFlags.enableGoalCollaboration,
    enableAIInsights: FeatureFlags.enableAIInsights,
    enableDarkMode: FeatureFlags.enableDarkMode,
    enableAnimations: FeatureFlags.enableAnimations,
    enableHaptics: FeatureFlags.enableHaptics,
    enableDebugMode: FeatureFlags.enableDebugMode,
    enableOfflineMode: FeatureFlags.enableOfflineMode,
    enableBiometricAuth: FeatureFlags.enableBiometricAuth,
  };
};

export default useFeatureFlags;

