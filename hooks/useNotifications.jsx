import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import Logger from '../utils/logger';
import * as PushNotifications from '../utils/pushNotifications';

export const useNotifications = (filters = {}) => {
  const { user, userProfile } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    if (!userProfile?.id) return;

    try {
      setLoading(true);
      let query = supabase
        .from('notifications')
        .select(`
          *,
          goal:goals(title, category, target_amount),
          transaction:transactions(amount, type, description),
          budget:budgets(name, amount, spent, period)
        `)
        .eq('user_id', userProfile.id)
        .eq('is_deleted', false)
        .order('created_at', { ascending: false });

      // Apply filters
      if (filters.type) {
        query = query.eq('type', filters.type);
      }
      if (filters.is_read !== undefined) {
        query = query.eq('is_read', filters.is_read);
      }
      if (filters.priority) {
        query = query.eq('priority', filters.priority);
      }

      const { data, error } = await query;

      if (error) throw error;
      setNotifications(data || []);
      
      // Calculate unread count
      const unread = (data || []).filter(n => !n.is_read).length;
      setUnreadCount(unread);

      Logger.info('Notifications fetched', { count: data?.length, unread });
    } catch (error) {
      Logger.error('Error fetching notifications', { userId: userProfile.id }, error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUnreadCount = async () => {
    if (!userProfile?.id) return;

    try {
      const { count, error } = await supabase
        .from('notifications')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userProfile.id)
        .eq('is_read', false)
        .eq('is_deleted', false);

      if (error) throw error;
      setUnreadCount(count || 0);
    } catch (error) {
      Logger.error('Error fetching unread count', { userId: userProfile.id }, error);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('id', notificationId)
        .eq('user_id', userProfile.id);

      if (error) throw error;

      // Update local state
      setNotifications(prev =>
        prev.map(n => (n.id === notificationId ? { ...n, is_read: true, read_at: new Date().toISOString() } : n))
      );
      setUnreadCount(prev => Math.max(0, prev - 1));

      Logger.info('Notification marked as read', { notificationId });
      return { error: null };
    } catch (error) {
      Logger.error('Error marking notification as read', { notificationId }, error);
      return { error: error.message };
    }
  };

  const markAsUnread = async (notificationId) => {
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ is_read: false })
        .eq('id', notificationId)
        .eq('user_id', userProfile.id);

      if (error) throw error;

      // Update local state
      setNotifications(prev =>
        prev.map(n => (n.id === notificationId ? { ...n, is_read: false, read_at: null } : n))
      );
      setUnreadCount(prev => prev + 1);

      Logger.info('Notification marked as unread', { notificationId });
      return { error: null };
    } catch (error) {
      Logger.error('Error marking notification as unread', { notificationId }, error);
      return { error: error.message };
    }
  };

  const markAllAsRead = async () => {
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('user_id', userProfile.id)
        .eq('is_read', false)
        .eq('is_deleted', false);

      if (error) throw error;

      // Update local state
      setNotifications(prev =>
        prev.map(n => ({ ...n, is_read: true, read_at: new Date().toISOString() }))
      );
      setUnreadCount(0);

      Logger.info('All notifications marked as read');
      return { error: null };
    } catch (error) {
      Logger.error('Error marking all as read', { userId: userProfile.id }, error);
      return { error: error.message };
    }
  };

  const deleteNotification = async (notificationId) => {
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ is_deleted: true })
        .eq('id', notificationId)
        .eq('user_id', userProfile.id);

      if (error) throw error;

      // Update local state
      const notification = notifications.find(n => n.id === notificationId);
      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      if (notification && !notification.is_read) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }

      Logger.info('Notification deleted', { notificationId });
      return { error: null };
    } catch (error) {
      Logger.error('Error deleting notification', { notificationId }, error);
      return { error: error.message };
    }
  };

  const deleteAllRead = async () => {
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ is_deleted: true })
        .eq('user_id', userProfile.id)
        .eq('is_read', true)
        .eq('is_deleted', false);

      if (error) throw error;

      // Update local state
      setNotifications(prev => prev.filter(n => !n.is_read));

      Logger.info('All read notifications deleted');
      return { error: null };
    } catch (error) {
      Logger.error('Error deleting all read', { userId: userProfile.id }, error);
      return { error: error.message };
    }
  };

  const createNotification = async (notification) => {
    try {
      const { data, error } = await supabase
        .from('notifications')
        .insert([{
          user_id: userProfile.id,
          ...notification,
        }])
        .select()
        .single();

      if (error) throw error;

      Logger.info('Notification created', { type: notification.type });
      await fetchNotifications(); // Refresh list
      return { data, error: null };
    } catch (error) {
      Logger.error('Error creating notification', { notification }, error);
      return { data: null, error: error.message };
    }
  };

  useEffect(() => {
    if (userProfile?.id) {
      fetchNotifications();

      // Subscribe to real-time updates
      const channel = supabase
        .channel('notifications-changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'notifications',
            filter: `user_id=eq.${userProfile.id}`,
          },
          (payload) => {
            Logger.info('Notification real-time update', { event: payload.eventType });
            
            // If a new notification is inserted, show push notification
            if (payload.eventType === 'INSERT' && payload.new) {
              const newNotification = payload.new;
              
              // Trigger local push notification
              PushNotifications.scheduleLocalNotification({
                title: newNotification.title || 'New Notification',
                body: newNotification.message || 'You have a new notification',
                data: {
                  notificationId: newNotification.id,
                  type: newNotification.type,
                  priority: newNotification.priority,
                },
              });
              
              Logger.info('Push notification triggered', { 
                title: newNotification.title 
              });
            }
            
            fetchNotifications();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [userProfile?.id, JSON.stringify(filters)]);

  return {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAsUnread,
    markAllAsRead,
    deleteNotification,
    deleteAllRead,
    createNotification,
    refreshNotifications: fetchNotifications,
    fetchUnreadCount,
  };
};

