import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { supabase } from '../lib/supabase';
import Logger from './logger';

// Configure how notifications should be handled when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Register for push notifications and get push token
 */
export async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#00C4A7',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      Logger.warn('Failed to get push notification permissions');
      return null;
    }
    
    try {
      // For Expo Go / Development: Use device push token (works for local notifications)
      // For Production Build: Would use Expo push token with projectId
      const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
      
      if (projectId) {
        // Production build with EAS
        token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
        Logger.info('Got Expo push token', { token });
      } else {
        // Expo Go / Development - use device token for local notifications
        const deviceToken = (await Notifications.getDevicePushTokenAsync()).data;
        token = `DeviceToken[${deviceToken}]`;
        Logger.info('Got device push token (Expo Go mode)', { token: deviceToken });
      }
    } catch (error) {
      Logger.error('Error getting push token', {}, error);
    }
  } else {
    Logger.warn('Must use physical device for Push Notifications');
  }

  return token;
}

/**
 * Schedule a local notification (appears immediately)
 */
export async function scheduleLocalNotification({
  title,
  body,
  data = {},
}) {
  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
        vibrate: [0, 250, 250, 250],
      },
      trigger: null, // Show immediately
    });
    
    Logger.info('Local notification scheduled', { id, title });
    return id;
  } catch (error) {
    Logger.error('Error scheduling local notification', { title }, error);
    return null;
  }
}

/**
 * Cancel a scheduled notification
 */
export async function cancelNotification(notificationId) {
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    Logger.info('Notification cancelled', { notificationId });
  } catch (error) {
    Logger.error('Error cancelling notification', { notificationId }, error);
  }
}

/**
 * Cancel all scheduled notifications
 */
export async function cancelAllNotifications() {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    Logger.info('All notifications cancelled');
  } catch (error) {
    Logger.error('Error cancelling all notifications', {}, error);
  }
}

/**
 * Get notification badge count
 */
export async function getBadgeCount() {
  try {
    const count = await Notifications.getBadgeCountAsync();
    return count;
  } catch (error) {
    Logger.error('Error getting badge count', {}, error);
    return 0;
  }
}

/**
 * Set notification badge count
 */
export async function setBadgeCount(count) {
  try {
    await Notifications.setBadgeCountAsync(count);
    Logger.info('Badge count set', { count });
  } catch (error) {
    Logger.error('Error setting badge count', { count }, error);
  }
}

/**
 * Clear notification badge
 */
export async function clearBadge() {
  try {
    await Notifications.setBadgeCountAsync(0);
    Logger.info('Badge cleared');
  } catch (error) {
    Logger.error('Error clearing badge', {}, error);
  }
}

/**
 * Add notification received listener
 * Called when notification is received while app is in foreground
 */
export function addNotificationReceivedListener(callback) {
  return Notifications.addNotificationReceivedListener(callback);
}

/**
 * Add notification response received listener
 * Called when user taps on notification
 */
export function addNotificationResponseReceivedListener(callback) {
  return Notifications.addNotificationResponseReceivedListener(callback);
}

/**
 * Save push token to Supabase for the current user
 */
export async function savePushToken(userId, token) {
  if (!token) return;

  try {
    const { error } = await supabase
      .from('users')
      .update({ push_token: token })
      .eq('id', userId);

    if (error) throw error;
    Logger.info('Push token saved to database', { userId });
  } catch (error) {
    Logger.error('Error saving push token', { userId }, error);
  }
}

export default {
  registerForPushNotificationsAsync,
  scheduleLocalNotification,
  cancelNotification,
  cancelAllNotifications,
  getBadgeCount,
  setBadgeCount,
  clearBadge,
  addNotificationReceivedListener,
  addNotificationResponseReceivedListener,
  savePushToken,
};

