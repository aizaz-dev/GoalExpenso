import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BORDER_RADIUS, FONT_SIZES, SPACING } from "../../constants/theme";
import { useTheme } from "../../contexts/ThemeContext";
import { useNotifications } from "../../hooks/useNotifications";
import { FormatUtils } from "../../utils/format";

export default function NotificationsScreen() {
  const router = useRouter();
  const { colors: COLORS, isDark } = useTheme();
  const { notifications, unreadCount, loading, markAsRead, markAsUnread, deleteNotification, markAllAsRead, deleteAllRead, refreshNotifications } = useNotifications();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'unread'

  const styles = {
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: SPACING.lg,
      paddingTop: SPACING.md,
      marginBottom: SPACING.md,
    },
    headerTitle: {
      fontSize: FONT_SIZES.xl,
      fontWeight: '700',
      color: COLORS.text,
    },
    headerRight: {
      flexDirection: 'row',
      gap: SPACING.sm,
    },
    filterContainer: {
      flexDirection: 'row',
      paddingHorizontal: SPACING.lg,
      marginBottom: SPACING.md,
      gap: SPACING.sm,
    },
    filterButton: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.xs,
      borderRadius: BORDER_RADIUS.full,
      borderWidth: 1,
    },
    notificationCard: {
      backgroundColor: COLORS.surface,
      marginHorizontal: SPACING.lg,
      marginBottom: SPACING.md,
      borderRadius: BORDER_RADIUS.lg,
      padding: SPACING.md,
      borderWidth: 1,
      borderColor: COLORS.border,
      shadowColor: "#000",
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 3,
      elevation: 1,
    },
    unreadCard: {
      borderLeftWidth: 3,
      borderLeftColor: COLORS.primary,
    },
    notificationHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: SPACING.xs,
    },
    notificationIcon: {
      width: 40,
      height: 40,
      borderRadius: BORDER_RADIUS.full,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: SPACING.sm,
    },
    notificationContent: {
      flex: 1,
    },
    notificationTitle: {
      fontSize: FONT_SIZES.md,
      fontWeight: '600',
      color: COLORS.text,
      marginBottom: SPACING.xs,
    },
    notificationMessage: {
      fontSize: FONT_SIZES.sm,
      color: COLORS.textSecondary,
      marginBottom: SPACING.xs,
    },
    notificationTime: {
      fontSize: FONT_SIZES.xs,
      color: COLORS.textMuted,
    },
    actionsContainer: {
      flexDirection: 'row',
      marginTop: SPACING.sm,
      gap: SPACING.sm,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: SPACING.sm,
      paddingVertical: SPACING.xs,
      borderRadius: BORDER_RADIUS.md,
      backgroundColor: COLORS.background,
      borderWidth: 1,
      borderColor: COLORS.border,
      gap: SPACING.xs,
    },
    actionButtonText: {
      fontSize: FONT_SIZES.xs,
      color: COLORS.textSecondary,
      fontWeight: '600',
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: SPACING.xxxl,
    },
    emptyText: {
      fontSize: FONT_SIZES.lg,
      fontWeight: '600',
      color: COLORS.text,
      marginTop: SPACING.md,
    },
    emptySubtext: {
      fontSize: FONT_SIZES.sm,
      color: COLORS.textMuted,
      marginTop: SPACING.xs,
    },
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshNotifications();
    setRefreshing(false);
  };

  const getNotificationIcon = (type) => {
    const icons = {
      goal_update: 'flag',
      budget_alert: 'warning',
      transaction: 'receipt',
      reminder: 'time',
      system: 'megaphone',
      achievement: 'trophy',
    };
    return icons[type] || 'notifications';
  };

  const getNotificationColor = (type) => {
    const colors = {
      goal_update: COLORS.primary,
      budget_alert: '#F59E0B',
      transaction: '#3B82F6',
      reminder: '#8B5CF6',
      system: COLORS.textMuted,
      achievement: '#F59E0B',
    };
    return colors[type] || COLORS.primary;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: COLORS.textMuted,
      medium: '#F59E0B',
      high: COLORS.danger,
    };
    return colors[priority] || COLORS.textMuted;
  };

  const handleNotificationPress = async (notification) => {
    // Mark as read if unread
    if (!notification.is_read) {
      await markAsRead(notification.id);
    }

    // Navigate to related screen
    if (notification.goal_id) {
      router.push(`/goal/${notification.goal_id}`);
    } else if (notification.transaction_id) {
      // Navigate to transactions (implement when ready)
      Alert.alert('Info', 'Transaction details coming soon!');
    } else if (notification.budget_id) {
      // Navigate to budgets (implement when ready)
      Alert.alert('Info', 'Budget details coming soon!');
    }
  };

  const handleMarkAllAsRead = () => {
    if (unreadCount === 0) return;
    
    Alert.alert(
      'Mark All as Read',
      `Mark all ${unreadCount} notifications as read?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Mark All',
          onPress: async () => {
            const { error } = await markAllAsRead();
            if (error) {
              Alert.alert('Error', error);
            }
          },
        },
      ]
    );
  };

  const handleDeleteAllRead = () => {
    const readCount = notifications.filter(n => n.is_read).length;
    if (readCount === 0) {
      Alert.alert('Info', 'No read notifications to delete');
      return;
    }

    Alert.alert(
      'Delete Read Notifications',
      `Delete ${readCount} read notifications?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await deleteAllRead();
            if (error) {
              Alert.alert('Error', error);
            }
          },
        },
      ]
    );
  };

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.is_read)
    : notifications;

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <Text style={{ fontSize: FONT_SIZES.xs, color: COLORS.textMuted, marginTop: 2 }}>
              {unreadCount} unread
            </Text>
          )}
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={handleMarkAllAsRead}
            style={{ padding: SPACING.xs }}
            disabled={unreadCount === 0}
          >
            <Ionicons name="checkmark-done" size={24} color={unreadCount > 0 ? COLORS.primary : COLORS.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleDeleteAllRead}
            style={{ padding: SPACING.xs }}
          >
            <Ionicons name="trash-outline" size={24} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            {
              backgroundColor: filter === 'all' ? COLORS.primaryLight : COLORS.background,
              borderColor: filter === 'all' ? COLORS.primary : COLORS.border,
            },
          ]}
          onPress={() => setFilter('all')}
        >
          <Text style={{ color: filter === 'all' ? COLORS.primary : COLORS.text, fontWeight: '600', fontSize: FONT_SIZES.sm }}>
            All ({notifications.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.filterButton,
            {
              backgroundColor: filter === 'unread' ? COLORS.primaryLight : COLORS.background,
              borderColor: filter === 'unread' ? COLORS.primary : COLORS.border,
            },
          ]}
          onPress={() => setFilter('unread')}
        >
          <Text style={{ color: filter === 'unread' ? COLORS.primary : COLORS.text, fontWeight: '600', fontSize: FONT_SIZES.sm }}>
            Unread ({unreadCount})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notifications List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
        }
      >
        {filteredNotifications.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={64} color={COLORS.textMuted} />
            <Text style={styles.emptyText}>
              {filter === 'unread' ? 'No Unread Notifications' : 'No Notifications'}
            </Text>
            <Text style={styles.emptySubtext}>
              {filter === 'unread' ? 'All caught up!' : "You'll see notifications here"}
            </Text>
          </View>
        ) : (
          filteredNotifications.map((notification) => {
            const iconColor = getNotificationColor(notification.type);
            const icon = getNotificationIcon(notification.type);

            return (
              <TouchableOpacity
                key={notification.id}
                style={[styles.notificationCard, !notification.is_read && styles.unreadCard]}
                onPress={() => handleNotificationPress(notification)}
                activeOpacity={0.7}
              >
                <View style={{ flexDirection: 'row' }}>
                  <View style={[styles.notificationIcon, { backgroundColor: `${iconColor}20` }]}>
                    <Ionicons name={icon} size={20} color={iconColor} />
                  </View>
                  <View style={styles.notificationContent}>
                    <View style={styles.notificationHeader}>
                      <Text style={styles.notificationTitle}>{notification.title}</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.xs }}>
                        {!notification.is_read && (
                          <View
                            style={{
                              width: 8,
                              height: 8,
                              borderRadius: 4,
                              backgroundColor: COLORS.primary,
                            }}
                          />
                        )}
                        <Ionicons
                          name="ellipse"
                          size={6}
                          color={getPriorityColor(notification.priority)}
                        />
                      </View>
                    </View>
                    {notification.message && (
                      <Text style={styles.notificationMessage} numberOfLines={2}>
                        {notification.message}
                      </Text>
                    )}
                    <Text style={styles.notificationTime}>
                      {FormatUtils.formatRelativeTime(notification.created_at)}
                    </Text>

                    {/* Actions */}
                    <View style={styles.actionsContainer}>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={(e) => {
                          e.stopPropagation();
                          notification.is_read ? markAsUnread(notification.id) : markAsRead(notification.id);
                        }}
                      >
                        <Ionicons
                          name={notification.is_read ? 'mail-unread-outline' : 'checkmark'}
                          size={14}
                          color={COLORS.textSecondary}
                        />
                        <Text style={styles.actionButtonText}>
                          {notification.is_read ? 'Unread' : 'Mark Read'}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={(e) => {
                          e.stopPropagation();
                          Alert.alert(
                            'Delete Notification',
                            'Are you sure?',
                            [
                              { text: 'Cancel', style: 'cancel' },
                              {
                                text: 'Delete',
                                style: 'destructive',
                                onPress: () => deleteNotification(notification.id),
                              },
                            ]
                          );
                        }}
                      >
                        <Ionicons name="trash-outline" size={14} color={COLORS.danger} />
                        <Text style={[styles.actionButtonText, { color: COLORS.danger }]}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

