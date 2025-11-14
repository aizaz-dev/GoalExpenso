/**
 * Goals Hook
 * Manage goals data and operations
 */

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import Logger from '../utils/logger';

export const useGoals = (status = null) => {
  const { userProfile } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGoals = async () => {
    if (!userProfile?.id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      let query = supabase
        .from('goals')
        .select('*')
        .eq('user_id', userProfile.id)
        .order('created_at', { ascending: false });

      if (status) {
        query = query.eq('status', status);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setGoals(data || []);
      Logger.info('Goals fetched', { count: data?.length, status });
    } catch (err) {
      Logger.error('Error fetching goals', { userId: userProfile.id }, err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, [userProfile?.id, status]);

  const createGoal = async (goalData) => {
    try {
      if (!userProfile?.id) {
        throw new Error('User not authenticated');
      }

      const newGoal = {
        user_id: userProfile.id,
        ...goalData,
        collected_amount: goalData.collected_amount || 0,
        status: 'active',
      };

      const { data, error: createError } = await supabase
        .from('goals')
        .insert([newGoal])
        .select()
        .single();

      if (createError) throw createError;

      setGoals((prev) => [data, ...prev]);
      Logger.info('Goal created', { goalId: data.id, title: data.title });
      return { data, error: null };
    } catch (err) {
      Logger.error('Error creating goal', {}, err);
      return { data: null, error: err.message };
    }
  };

  const updateGoal = async (goalId, updates) => {
    try {
      const { data, error: updateError } = await supabase
        .from('goals')
        .update(updates)
        .eq('id', goalId)
        .select()
        .single();

      if (updateError) throw updateError;

      setGoals((prev) =>
        prev.map((goal) => (goal.id === goalId ? data : goal))
      );
      Logger.info('Goal updated', { goalId, updates });
      return { data, error: null };
    } catch (err) {
      Logger.error('Error updating goal', { goalId }, err);
      return { data: null, error: err.message };
    }
  };

  const deleteGoal = async (goalId) => {
    try {
      const { error: deleteError } = await supabase
        .from('goals')
        .delete()
        .eq('id', goalId);

      if (deleteError) throw deleteError;

      setGoals((prev) => prev.filter((goal) => goal.id !== goalId));
      Logger.info('Goal deleted', { goalId });
      return { error: null };
    } catch (err) {
      Logger.error('Error deleting goal', { goalId }, err);
      return { error: err.message };
    }
  };

  const addContribution = async (goalId, amount) => {
    try {
      if (!userProfile?.id) {
        throw new Error('User not authenticated');
      }

      const contribution = {
        goal_id: goalId,
        user_id: userProfile.id,
        amount,
        date: new Date().toISOString().split('T')[0],
      };

      const { data, error: contributionError } = await supabase
        .from('goal_contributions')
        .insert([contribution])
        .select()
        .single();

      if (contributionError) throw contributionError;

      // Refresh goals to get updated collected_amount
      await fetchGoals();
      
      Logger.info('Contribution added', { goalId, amount });
      return { data, error: null };
    } catch (err) {
      Logger.error('Error adding contribution', { goalId, amount }, err);
      return { data: null, error: err.message };
    }
  };

  const getGoalStats = () => {
    const totalGoals = goals.length;
    const activeGoals = goals.filter((g) => g.status === 'active').length;
    const completedGoals = goals.filter((g) => g.status === 'completed').length;
    const totalTarget = goals.reduce((sum, g) => sum + Number(g.target_amount), 0);
    const totalCollected = goals.reduce((sum, g) => sum + Number(g.collected_amount), 0);
    const completionRate = totalTarget > 0 ? (totalCollected / totalTarget) * 100 : 0;

    return {
      totalGoals,
      activeGoals,
      completedGoals,
      totalTarget,
      totalCollected,
      completionRate,
    };
  };

  return {
    goals,
    loading,
    error,
    createGoal,
    updateGoal,
    deleteGoal,
    addContribution,
    refreshGoals: fetchGoals,
    stats: getGoalStats(),
  };
};

export const useGoal = (goalId) => {
  const [goal, setGoal] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGoalDetails = async () => {
    try {
      setLoading(true);

      // Fetch goal
      const { data: goalData, error: goalError } = await supabase
        .from('goals')
        .select('*')
        .eq('id', goalId)
        .single();

      if (goalError) throw goalError;

      // Fetch contributions
      const { data: contribData, error: contribError } = await supabase
        .from('goal_contributions')
        .select('*')
        .eq('goal_id', goalId)
        .order('date', { ascending: false });

      if (contribError) throw contribError;

      setGoal(goalData);
      setContributions(contribData || []);
      Logger.info('Goal details fetched', { goalId });
    } catch (err) {
      Logger.error('Error fetching goal details', { goalId }, err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (goalId) {
      fetchGoalDetails();
    }
  }, [goalId]);

  return {
    goal,
    contributions,
    loading,
    error,
    refresh: fetchGoalDetails,
  };
};

export default useGoals;




