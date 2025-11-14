import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { supabase } from '../lib/supabase';
import Logger from './logger';

/**
 * GDPR Compliance Tools
 * Provides data export, deletion, and privacy controls
 */

class GDPRCompliance {
  /**
   * Export all user data in JSON format
   * @param {string} userId - User ID
   * @returns {Promise<Object>} User data export
   */
  async exportUserData(userId) {
    try {
      Logger.info('Starting user data export', { userId });

      // Fetch all user-related data
      const [
        userProfile,
        goals,
        contributions,
        transactions,
        budgets,
        notifications,
        accounts,
      ] = await Promise.all([
        this._fetchUserProfile(userId),
        this._fetchGoals(userId),
        this._fetchContributions(userId),
        this._fetchTransactions(userId),
        this._fetchBudgets(userId),
        this._fetchNotifications(userId),
        this._fetchAccounts(userId),
      ]);

      const exportData = {
        exportDate: new Date().toISOString(),
        userId,
        profile: userProfile,
        goals,
        contributions,
        transactions,
        budgets,
        notifications,
        accounts,
        metadata: {
          totalGoals: goals.length,
          totalContributions: contributions.length,
          totalTransactions: transactions.length,
          totalBudgets: budgets.length,
        },
      };

      Logger.info('User data export completed', {
        userId,
        dataSize: JSON.stringify(exportData).length,
      });

      return exportData;
    } catch (error) {
      Logger.error('Error exporting user data', { userId }, error);
      throw error;
    }
  }

  /**
   * Download user data as JSON file
   * @param {string} userId - User ID
   * @returns {Promise<string>} File path
   */
  async downloadUserData(userId) {
    try {
      const data = await this.exportUserData(userId);
      const fileName = `goalexpenso_data_${userId}_${Date.now()}.json`;
      const filePath = `${FileSystem.documentDirectory}${fileName}`;

      await FileSystem.writeAsStringAsync(
        filePath,
        JSON.stringify(data, null, 2),
        { encoding: FileSystem.EncodingType.UTF8 }
      );

      Logger.info('User data file created', { userId, filePath });

      // Share the file
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(filePath, {
          mimeType: 'application/json',
          dialogTitle: 'Export Your Data',
        });
      }

      return filePath;
    } catch (error) {
      Logger.error('Error downloading user data', { userId }, error);
      throw error;
    }
  }

  /**
   * Delete all user data (GDPR Right to be Forgotten)
   * @param {string} userId - User ID
   * @param {boolean} confirmDelete - Confirmation flag
   * @returns {Promise<boolean>} Success status
   */
  async deleteUserData(userId, confirmDelete = false) {
    if (!confirmDelete) {
      throw new Error('Delete confirmation required');
    }

    try {
      Logger.info('Starting user data deletion', { userId });

      // Delete in order (respecting foreign key constraints)
      await this._deleteNotifications(userId);
      await this._deleteContributions(userId);
      await this._deleteGoals(userId);
      await this._deleteTransactions(userId);
      await this._deleteBudgets(userId);
      await this._deleteAccounts(userId);
      await this._deleteUserProfile(userId);

      Logger.info('User data deletion completed', { userId });
      return true;
    } catch (error) {
      Logger.error('Error deleting user data', { userId }, error);
      throw error;
    }
  }

  /**
   * Anonymize user data instead of deleting
   * @param {string} userId - User ID
   * @returns {Promise<boolean>} Success status
   */
  async anonymizeUserData(userId) {
    try {
      Logger.info('Starting user data anonymization', { userId });

      const anonymousData = {
        full_name: 'Anonymous User',
        email: `anonymous_${Date.now()}@deleted.com`,
        avatar_url: null,
        phone: null,
        bio: null,
        anonymized_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('users')
        .update(anonymousData)
        .eq('id', userId);

      if (error) throw error;

      Logger.info('User data anonymized', { userId });
      return true;
    } catch (error) {
      Logger.error('Error anonymizing user data', { userId }, error);
      throw error;
    }
  }

  // Private helper methods for fetching data
  async _fetchUserProfile(userId) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  }

  async _fetchGoals(userId) {
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data || [];
  }

  async _fetchContributions(userId) {
    const { data, error } = await supabase
      .from('goal_contributions')
      .select('*, goals!inner(user_id)')
      .eq('goals.user_id', userId);
    
    if (error) throw error;
    return data || [];
  }

  async _fetchTransactions(userId) {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data || [];
  }

  async _fetchBudgets(userId) {
    const { data, error } = await supabase
      .from('budgets')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data || [];
  }

  async _fetchNotifications(userId) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data || [];
  }

  async _fetchAccounts(userId) {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data || [];
  }

  // Private helper methods for deleting data
  async _deleteNotifications(userId) {
    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('user_id', userId);
    
    if (error) throw error;
  }

  async _deleteContributions(userId) {
    // Delete contributions for user's goals
    const { data: goals } = await supabase
      .from('goals')
      .select('id')
      .eq('user_id', userId);
    
    if (goals && goals.length > 0) {
      const goalIds = goals.map(g => g.id);
      const { error } = await supabase
        .from('goal_contributions')
        .delete()
        .in('goal_id', goalIds);
      
      if (error) throw error;
    }
  }

  async _deleteGoals(userId) {
    const { error } = await supabase
      .from('goals')
      .delete()
      .eq('user_id', userId);
    
    if (error) throw error;
  }

  async _deleteTransactions(userId) {
    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('user_id', userId);
    
    if (error) throw error;
  }

  async _deleteBudgets(userId) {
    const { error } = await supabase
      .from('budgets')
      .delete()
      .eq('user_id', userId);
    
    if (error) throw error;
  }

  async _deleteAccounts(userId) {
    const { error } = await supabase
      .from('accounts')
      .delete()
      .eq('user_id', userId);
    
    if (error) throw error;
  }

  async _deleteUserProfile(userId) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId);
    
    if (error) throw error;
  }

  /**
   * Get user's data processing consent status
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Consent status
   */
  async getConsentStatus(userId) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('consent_analytics, consent_marketing, consent_personalization')
        .eq('id', userId)
        .single();
      
      if (error) throw error;

      return {
        analytics: data?.consent_analytics ?? true,
        marketing: data?.consent_marketing ?? false,
        personalization: data?.consent_personalization ?? true,
      };
    } catch (error) {
      Logger.error('Error fetching consent status', { userId }, error);
      return {
        analytics: true,
        marketing: false,
        personalization: true,
      };
    }
  }

  /**
   * Update user's data processing consent
   * @param {string} userId - User ID
   * @param {Object} consents - Consent preferences
   * @returns {Promise<boolean>} Success status
   */
  async updateConsent(userId, consents) {
    try {
      const { error } = await supabase
        .from('users')
        .update({
          consent_analytics: consents.analytics,
          consent_marketing: consents.marketing,
          consent_personalization: consents.personalization,
          consent_updated_at: new Date().toISOString(),
        })
        .eq('id', userId);
      
      if (error) throw error;

      Logger.info('User consent updated', { userId, consents });
      return true;
    } catch (error) {
      Logger.error('Error updating consent', { userId, consents }, error);
      throw error;
    }
  }
}

export default new GDPRCompliance();

