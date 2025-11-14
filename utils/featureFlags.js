import AsyncStorage from '@react-native-async-storage/async-storage';
import Logger from './logger';

/**
 * Feature Flags System
 * Allows enabling/disabling features without code deployment
 */

const FEATURE_FLAGS_KEY = '@feature_flags';

// Default feature flags
const DEFAULT_FLAGS = {
  // Core features
  enableGoals: true,
  enableTransactions: true,
  enableBudgets: true,
  enableNotifications: true,
  
  // New/Beta features
  enableAdvancedAnalytics: false,
  enableSocialSharing: false,
  enableGoalCollaboration: false,
  enableAIInsights: false,
  enableCryptocurrency: false,
  
  // UI features
  enableDarkMode: true,
  enableAnimations: true,
  enableHaptics: true,
  
  // Admin features
  enableDebugMode: __DEV__,
  enablePerformanceMonitoring: true,
  
  // Experimental
  enableOfflineMode: false,
  enableBiometricAuth: false,
  enableVoiceCommands: false,
};

class FeatureFlags {
  constructor() {
    this.flags = { ...DEFAULT_FLAGS };
    this.listeners = new Set();
    this.initialized = false;
  }

  // Initialize feature flags from storage
  async initialize() {
    try {
      const stored = await AsyncStorage.getItem(FEATURE_FLAGS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        this.flags = { ...DEFAULT_FLAGS, ...parsed };
        Logger.info('Feature flags loaded from storage', { flags: this.flags });
      } else {
        Logger.info('Using default feature flags');
      }
      this.initialized = true;
      this._notifyListeners();
    } catch (error) {
      Logger.error('Error loading feature flags', {}, error);
      this.flags = { ...DEFAULT_FLAGS };
      this.initialized = true;
    }
  }

  // Get a feature flag value
  isEnabled(flagName) {
    if (!this.initialized) {
      Logger.warn('Feature flags not initialized, using default');
      return DEFAULT_FLAGS[flagName] ?? false;
    }
    return this.flags[flagName] ?? false;
  }

  // Set a feature flag value
  async setFlag(flagName, value) {
    try {
      this.flags[flagName] = value;
      await AsyncStorage.setItem(FEATURE_FLAGS_KEY, JSON.stringify(this.flags));
      Logger.info(`Feature flag updated: ${flagName} = ${value}`);
      this._notifyListeners();
      return true;
    } catch (error) {
      Logger.error('Error setting feature flag', { flagName, value }, error);
      return false;
    }
  }

  // Set multiple flags at once
  async setFlags(flags) {
    try {
      this.flags = { ...this.flags, ...flags };
      await AsyncStorage.setItem(FEATURE_FLAGS_KEY, JSON.stringify(this.flags));
      Logger.info('Multiple feature flags updated', { flags });
      this._notifyListeners();
      return true;
    } catch (error) {
      Logger.error('Error setting feature flags', { flags }, error);
      return false;
    }
  }

  // Get all flags
  getAllFlags() {
    return { ...this.flags };
  }

  // Reset to defaults
  async resetToDefaults() {
    try {
      this.flags = { ...DEFAULT_FLAGS };
      await AsyncStorage.setItem(FEATURE_FLAGS_KEY, JSON.stringify(this.flags));
      Logger.info('Feature flags reset to defaults');
      this._notifyListeners();
      return true;
    } catch (error) {
      Logger.error('Error resetting feature flags', {}, error);
      return false;
    }
  }

  // Subscribe to flag changes
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  // Notify all listeners of changes
  _notifyListeners() {
    this.listeners.forEach(listener => {
      try {
        listener(this.flags);
      } catch (error) {
        Logger.error('Error in feature flag listener', {}, error);
      }
    });
  }

  // Fetch remote feature flags (from Supabase or API)
  async fetchRemoteFlags(userId) {
    try {
      // TODO: Implement remote feature flags from Supabase
      // This allows server-side control of features per user or globally
      
      // Example implementation:
      // const { data, error } = await supabase
      //   .from('feature_flags')
      //   .select('*')
      //   .or(`user_id.eq.${userId},user_id.is.null`)
      //   .order('user_id', { ascending: false }); // User-specific flags override global
      
      // if (!error && data && data.length > 0) {
      //   const remoteFlags = data.reduce((acc, flag) => {
      //     acc[flag.flag_name] = flag.enabled;
      //     return acc;
      //   }, {});
      //   await this.setFlags(remoteFlags);
      // }
      
      Logger.info('Remote feature flags fetch not implemented yet');
      return false;
    } catch (error) {
      Logger.error('Error fetching remote feature flags', { userId }, error);
      return false;
    }
  }

  // Helper methods for common features
  get enableGoals() {
    return this.isEnabled('enableGoals');
  }

  get enableTransactions() {
    return this.isEnabled('enableTransactions');
  }

  get enableBudgets() {
    return this.isEnabled('enableBudgets');
  }

  get enableNotifications() {
    return this.isEnabled('enableNotifications');
  }

  get enableAdvancedAnalytics() {
    return this.isEnabled('enableAdvancedAnalytics');
  }

  get enableSocialSharing() {
    return this.isEnabled('enableSocialSharing');
  }

  get enableGoalCollaboration() {
    return this.isEnabled('enableGoalCollaboration');
  }

  get enableAIInsights() {
    return this.isEnabled('enableAIInsights');
  }

  get enableDarkMode() {
    return this.isEnabled('enableDarkMode');
  }

  get enableAnimations() {
    return this.isEnabled('enableAnimations');
  }

  get enableHaptics() {
    return this.isEnabled('enableHaptics');
  }

  get enableDebugMode() {
    return this.isEnabled('enableDebugMode');
  }

  get enableOfflineMode() {
    return this.isEnabled('enableOfflineMode');
  }

  get enableBiometricAuth() {
    return this.isEnabled('enableBiometricAuth');
  }
}

export default new FeatureFlags();

