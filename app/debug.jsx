import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BORDER_RADIUS, FONT_SIZES, SHADOWS, SPACING } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { useNotifications } from '../hooks/useNotifications';
import { supabase } from '../lib/supabase';

export default function DebugScreen() {
  const router = useRouter();
  const { colors: COLORS } = useTheme();
  const { createNotification, deleteAllRead } = useNotifications();
  const [creating, setCreating] = useState(false);
  const [sending, setSending] = useState(false);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: SPACING.lg,
      paddingVertical: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
    },
    backButton: {
      marginRight: SPACING.md,
    },
    headerTitle: {
      fontSize: FONT_SIZES.xl,
      fontWeight: '700',
      color: COLORS.text,
    },
    content: {
      padding: SPACING.lg,
    },
    section: {
      marginBottom: SPACING.xxl,
    },
    sectionTitle: {
      fontSize: FONT_SIZES.lg,
      fontWeight: '700',
      color: COLORS.text,
      marginBottom: SPACING.md,
    },
    sectionDescription: {
      fontSize: FONT_SIZES.sm,
      color: COLORS.textSecondary,
      marginBottom: SPACING.lg,
      lineHeight: 20,
    },
    buttonRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: SPACING.md,
    },
    button: {
      backgroundColor: COLORS.surface,
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.lg,
      borderRadius: BORDER_RADIUS.md,
      borderWidth: 1,
      borderColor: COLORS.border,
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.sm,
      ...SHADOWS.sm,
    },
    buttonPrimary: {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
    },
    buttonDanger: {
      backgroundColor: COLORS.danger,
      borderColor: COLORS.danger,
    },
    buttonSuccess: {
      backgroundColor: COLORS.success,
      borderColor: COLORS.success,
    },
    buttonWarning: {
      backgroundColor: COLORS.warning,
      borderColor: COLORS.warning,
    },
    buttonText: {
      fontSize: FONT_SIZES.sm,
      fontWeight: '600',
      color: COLORS.text,
    },
    buttonTextWhite: {
      color: COLORS.surface,
    },
    warningBox: {
      backgroundColor: `${COLORS.warning}20`,
      borderLeftWidth: 4,
      borderLeftColor: COLORS.warning,
      padding: SPACING.md,
      borderRadius: BORDER_RADIUS.sm,
      marginBottom: SPACING.lg,
    },
    warningText: {
      fontSize: FONT_SIZES.sm,
      color: COLORS.text,
      lineHeight: 20,
    },
  });

  const testNotifications = [
    {
      type: 'goal_update',
      priority: 'high',
      title: '🎉 Goal Completed!',
      message: 'Congratulations! You have successfully completed your "Dream Vacation" goal!',
      icon: '🎯',
      color: COLORS.success,
    },
    {
      type: 'budget_alert',
      priority: 'high',
      title: '⚠️ Budget Alert',
      message: 'You have exceeded 90% of your monthly grocery budget. Consider reducing expenses.',
      icon: '💰',
      color: COLORS.danger,
    },
    {
      type: 'transaction',
      priority: 'low',
      title: '💰 Payment Received',
      message: 'You received a payment of ₨5,000 from John Doe.',
      icon: '💳',
      color: COLORS.info,
    },
    {
      type: 'reminder',
      priority: 'medium',
      title: '📅 Monthly Savings Reminder',
      message: 'Don\'t forget to add ₨10,000 to your emergency fund this month!',
      icon: '🔔',
      color: COLORS.primary,
    },
    {
      type: 'system',
      priority: 'low',
      title: '🔔 New Feature Available',
      message: 'Check out our new budgeting tools in the Wallet section!',
      icon: '⚙️',
      color: COLORS.textSecondary,
    },
    {
      type: 'achievement',
      priority: 'high',
      title: '🏆 Milestone Reached!',
      message: 'Amazing! You\'ve saved ₨100,000 this month. Keep up the great work!',
      icon: '🏆',
      color: COLORS.warning,
    },
  ];

  const handleCreateNotification = async (notification) => {
    setCreating(true);
    const { error } = await createNotification(notification);
    setCreating(false);

    if (error) {
      Alert.alert('Error', `Failed to create notification: ${error}`);
    } else {
      Alert.alert('Success', 'Test notification created! Check the Notifications tab.');
    }
  };

  const handleCreateMultiple = async () => {
    setCreating(true);
    let count = 0;
    for (const notification of testNotifications.slice(0, 3)) {
      const { error } = await createNotification(notification);
      if (!error) count++;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    setCreating(false);
    Alert.alert('Success', `Created ${count} test notifications!`);
  };

  const handleClearAll = async () => {
    Alert.alert(
      'Clear All Notifications',
      'This will delete all READ notifications. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await deleteAllRead();
            if (error) {
              Alert.alert('Error', error);
            } else {
              Alert.alert('Success', 'All read notifications deleted!');
            }
          },
        },
      ]
    );
  };

  const handleSendGoalProgressNotifications = async () => {
    Alert.alert(
      'Send Goal Progress Notifications',
      'This will send a notification to all users about their active goals completion percentage. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send',
          onPress: async () => {
            setSending(true);
            try {
              // Fetch all active goals with user info
              const { data: goals, error: goalsError } = await supabase
                .from('goals')
                .select(`
                  id,
                  user_id,
                  title,
                  target_amount,
                  collected_amount,
                  status,
                  category
                `)
                .eq('status', 'active');

              if (goalsError) throw goalsError;

              if (!goals || goals.length === 0) {
                Alert.alert('Info', 'No active goals found.');
                setSending(false);
                return;
              }

              // Group goals by user
              const goalsByUser = goals.reduce((acc, goal) => {
                if (!acc[goal.user_id]) {
                  acc[goal.user_id] = [];
                }
                acc[goal.user_id].push(goal);
                return acc;
              }, {});

              let successCount = 0;
              let errorCount = 0;

              // Send notification to each user
              for (const [userId, userGoals] of Object.entries(goalsByUser)) {
                try {
                  // Calculate overall completion percentage
                  const totalTarget = userGoals.reduce((sum, g) => sum + Number(g.target_amount), 0);
                  const totalCollected = userGoals.reduce((sum, g) => sum + Number(g.collected_amount), 0);
                  const completionPercentage = totalTarget > 0 
                    ? Math.round((totalCollected / totalTarget) * 100) 
                    : 0;

                  // Find the goal closest to completion
                  const closestGoal = userGoals.reduce((closest, goal) => {
                    const percentage = (Number(goal.collected_amount) / Number(goal.target_amount)) * 100;
                    const closestPercentage = (Number(closest.collected_amount) / Number(closest.target_amount)) * 100;
                    return percentage > closestPercentage ? goal : closest;
                  });

                  const closestGoalPercentage = Math.round(
                    (Number(closestGoal.collected_amount) / Number(closestGoal.target_amount)) * 100
                  );

                  // Determine message and priority based on completion
                  let message, priority, emoji;
                  if (completionPercentage >= 75) {
                    emoji = '🎉';
                    priority = 'high';
                    message = `Amazing progress! Your goals are ${completionPercentage}% complete. Your "${closestGoal.title}" goal is at ${closestGoalPercentage}%! Keep it up!`;
                  } else if (completionPercentage >= 50) {
                    emoji = '💪';
                    priority = 'medium';
                    message = `Great work! You're ${completionPercentage}% towards your goals. Your "${closestGoal.title}" goal is ${closestGoalPercentage}% complete!`;
                  } else if (completionPercentage >= 25) {
                    emoji = '📈';
                    priority = 'medium';
                    message = `You're ${completionPercentage}% towards your goals! Your "${closestGoal.title}" goal is ${closestGoalPercentage}% complete. Keep saving!`;
                  } else {
                    emoji = '🎯';
                    priority = 'low';
                    message = `Your goals are ${completionPercentage}% complete. Start with your "${closestGoal.title}" goal - every step counts!`;
                  }

                  // Insert notification directly to database
                  const { error: notifError } = await supabase
                    .from('notifications')
                    .insert({
                      user_id: userId,
                      goal_id: closestGoal.id,
                      type: 'goal_update',
                      priority: priority,
                      title: `${emoji} Your Goals Progress`,
                      message: message,
                      is_read: false,
                      is_deleted: false,
                    });

                  if (notifError) {
                    console.error('Error sending notification to user:', userId, notifError);
                    errorCount++;
                  } else {
                    successCount++;
                  }

                  // Small delay to avoid rate limiting
                  await new Promise(resolve => setTimeout(resolve, 100));
                } catch (err) {
                  console.error('Error processing user:', userId, err);
                  errorCount++;
                }
              }

              Alert.alert(
                'Notifications Sent!',
                `Successfully sent to ${successCount} user(s).${errorCount > 0 ? `\n${errorCount} failed.` : ''}`
              );
            } catch (error) {
              console.error('Error sending goal progress notifications:', error);
              Alert.alert('Error', `Failed to send notifications: ${error.message}`);
            } finally {
              setSending(false);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Debug: Notifications</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Warning Box */}
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            ⚠️ This is a debug screen for testing notifications. Use the buttons below to create test notifications.
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.buttonSuccess]}
              onPress={handleCreateMultiple}
              disabled={creating || sending}
            >
              <Text style={[styles.buttonText, styles.buttonTextWhite]}>
                Create 3 Notifications
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonDanger]}
              onPress={handleClearAll}
              disabled={creating || sending}
            >
              <Text style={[styles.buttonText, styles.buttonTextWhite]}>
                Clear All Read
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonPrimary]}
              onPress={() => router.push('/(tabs)/notifications')}
            >
              <Ionicons name="notifications" size={16} color={COLORS.surface} />
              <Text style={[styles.buttonText, styles.buttonTextWhite]}>
                View Notifications
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bulk Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bulk Notifications</Text>
          <Text style={styles.sectionDescription}>
            Send notifications to all users based on their goal progress. This will calculate each user's completion percentage and send a personalized notification.
          </Text>
          
          <TouchableOpacity
            style={[styles.button, styles.buttonWarning, { marginBottom: SPACING.md }]}
            onPress={handleSendGoalProgressNotifications}
            disabled={creating || sending}
          >
            <Ionicons name="send" size={16} color={COLORS.surface} />
            <Text style={[styles.buttonText, styles.buttonTextWhite]}>
              {sending ? 'Sending...' : 'Send Goal Progress to All Users'}
            </Text>
          </TouchableOpacity>

          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              💡 This will send a notification to every user with active goals. The message is personalized based on their completion percentage (0-25%, 25-50%, 50-75%, 75-100%).
            </Text>
          </View>
        </View>

        {/* Test Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Create Test Notification</Text>
          <Text style={styles.sectionDescription}>
            Tap any button below to create a specific test notification. Check the Notifications tab to see the result.
          </Text>
          
          {testNotifications.map((notification, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.button, { marginBottom: SPACING.md }]}
              onPress={() => handleCreateNotification(notification)}
              disabled={creating}
            >
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: `${notification.color}20`,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 16 }}>{notification.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.buttonText, { marginBottom: 2 }]}>
                  {notification.title}
                </Text>
                <Text
                  style={[
                    styles.buttonText,
                    { color: COLORS.textSecondary, fontWeight: '400' },
                  ]}
                  numberOfLines={1}
                >
                  {notification.message}
                </Text>
              </View>
              <View
                style={{
                  paddingHorizontal: SPACING.sm,
                  paddingVertical: 2,
                  borderRadius: BORDER_RADIUS.sm,
                  backgroundColor:
                    notification.priority === 'high'
                      ? `${COLORS.danger}20`
                      : notification.priority === 'medium'
                      ? `${COLORS.warning}20`
                      : `${COLORS.textSecondary}20`,
                }}
              >
                <Text
                  style={{
                    fontSize: FONT_SIZES.xs,
                    fontWeight: '600',
                    color:
                      notification.priority === 'high'
                        ? COLORS.danger
                        : notification.priority === 'medium'
                        ? COLORS.warning
                        : COLORS.textSecondary,
                  }}
                >
                  {notification.priority.toUpperCase()}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Instructions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Testing Checklist</Text>
          <Text style={styles.sectionDescription}>
            ✓ Create notifications using buttons above{'\n'}
            ✓ Check the Notifications tab badge count{'\n'}
            ✓ Tap notification to mark as read{'\n'}
            ✓ Long-press to mark as unread{'\n'}
            ✓ Test filter tabs (All/Unread){'\n'}
            ✓ Test pull-to-refresh{'\n'}
            ✓ Toggle dark mode and check UI{'\n'}
            ✓ Test delete notification{'\n'}
            ✓ Test "Mark all as read" action
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
