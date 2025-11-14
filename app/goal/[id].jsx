import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Alert, TextInput, Modal, ActivityIndicator } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import ProgressCircle from "../../components/ProgressCircle";
import { useGoal, useGoals } from "../../hooks/useGoals";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { FormatUtils } from "../../utils/format";
import { SPACING, FONT_SIZES, BORDER_RADIUS } from "../../constants/theme";
import Logger from "../../utils/logger";

export default function GoalDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { userProfile } = useAuth();
  const { colors: COLORS, isDark } = useTheme();
  const { goal, contributions, loading, refresh } = useGoal(id);
  const { deleteGoal, updateGoal, addContribution } = useGoals();
  const [showContributionModal, setShowContributionModal] = useState(false);
  const [contributionAmount, setContributionAmount] = useState('');
  const [contributing, setContributing] = useState(false);

  // Dynamic styles based on theme
  const styles = {
    card: {
      backgroundColor: COLORS.surface,
      padding: SPACING.lg,
      borderRadius: BORDER_RADIUS.lg,
      marginVertical: SPACING.xs,
      borderWidth: 1,
      borderColor: COLORS.border,
      shadowColor: "#000",
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 3,
      elevation: 1,
    },
    label: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginBottom: SPACING.xs },
    value: { color: COLORS.text, fontSize: FONT_SIZES.lg, fontWeight: "600" },
    sectionTitle: {
      marginTop: SPACING.xl,
      fontWeight: "700",
      fontSize: FONT_SIZES.lg,
      marginBottom: SPACING.md,
      color: COLORS.text,
    },
    milestoneCard: {
      backgroundColor: COLORS.surface,
      borderRadius: BORDER_RADIUS.lg,
      padding: SPACING.lg,
      marginBottom: SPACING.lg,
      borderWidth: 1,
      borderColor: COLORS.border,
      shadowColor: "#000",
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 3,
      elevation: 1,
    },
    deleteBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: SPACING.md,
      marginTop: SPACING.lg,
      padding: SPACING.md,
      borderRadius: BORDER_RADIUS.md,
      borderWidth: 1,
      borderColor: COLORS.danger,
      backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)',
    },
    addBtn: {
      backgroundColor: COLORS.primary,
      paddingVertical: SPACING.lg,
      borderRadius: BORDER_RADIUS.lg,
      alignItems: "center",
      shadowColor: COLORS.primary,
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 4,
    },
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  if (!goal) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: COLORS.textMuted }}>Goal not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: SPACING.lg }}>
          <Text style={{ color: COLORS.primary }}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const progress = (Number(goal.collected_amount) / Number(goal.target_amount)) * 100;
  const remaining = Number(goal.target_amount) - Number(goal.collected_amount);

  const handleAddContribution = async () => {
    if (!contributionAmount || isNaN(Number(contributionAmount)) || Number(contributionAmount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    try {
      setContributing(true);
      const { error } = await addContribution(goal.id, Number(contributionAmount));

      if (error) {
        Alert.alert('Error', error);
        return;
      }

      Alert.alert('Success', 'Contribution added successfully!');
      setShowContributionModal(false);
      setContributionAmount('');
      await refresh();
    } catch (error) {
      Logger.error('Error adding contribution', { goalId: goal.id }, error);
      Alert.alert('Error', 'Failed to add contribution');
    } finally {
      setContributing(false);
    }
  };

  const handleDeleteGoal = () => {
    Alert.alert(
      'Delete Goal',
      'Are you sure you want to delete this goal? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await deleteGoal(goal.id);
            if (error) {
              Alert.alert('Error', error);
            } else {
              router.back();
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
    <ScrollView
      contentContainerStyle={{
          paddingTop: SPACING.md,
          paddingHorizontal: SPACING.lg,
          paddingBottom: 100,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
            marginBottom: SPACING.lg,
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
          <Text style={{ fontSize: FONT_SIZES.lg, fontWeight: "700", color: COLORS.text, flex: 1, textAlign: 'center' }}>
            {goal.title}
        </Text>
          <View style={{ width: 24 }} />
      </View>

      {/* Progress Circle */}
        <View style={{ alignItems: "center", marginBottom: SPACING.xl }}>
          <ProgressCircle percentage={Math.min(progress, 100)} size={130} />
          <View style={{ position: 'absolute', top: 150, alignItems: 'center' }}>
            <Text style={{ fontSize: FONT_SIZES.xxl, fontWeight: '700', color: COLORS.primary }}>
              {Math.round(progress)}%
            </Text>
            <Text style={{ fontSize: FONT_SIZES.sm, color: COLORS.textMuted }}>Complete</Text>
          </View>
      </View>

      {/* Stats Cards */}
      <View style={styles.card}>
        <Text style={styles.label}>Target</Text>
          <Text style={styles.value}>{FormatUtils.formatCurrency(goal.target_amount, userProfile?.currency_code)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Saved</Text>
          <Text style={[styles.value, { color: COLORS.primary }]}>
            {FormatUtils.formatCurrency(goal.collected_amount, userProfile?.currency_code)}
          </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Remaining</Text>
          <Text style={styles.value}>{FormatUtils.formatCurrency(remaining, userProfile?.currency_code)}</Text>
      </View>

        {/* Goal Info */}
        {goal.category && (
          <View style={styles.card}>
            <Text style={styles.label}>Category</Text>
            <Text style={styles.value}>{goal.category.charAt(0).toUpperCase() + goal.category.slice(1)}</Text>
          </View>
        )}

        {goal.target_date && (
          <View style={styles.card}>
            <Text style={styles.label}>Target Date</Text>
            <Text style={styles.value}>{FormatUtils.formatDate(goal.target_date)}</Text>
          </View>
        )}

        {goal.notes && (
          <View style={styles.card}>
            <Text style={styles.label}>Notes</Text>
            <Text style={[styles.value, { fontSize: FONT_SIZES.md }]}>{goal.notes}</Text>
          </View>
        )}

        {/* Recent Contributions */}
        {contributions.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Recent Contributions</Text>
      <View style={styles.milestoneCard}>
              {contributions.slice(0, 5).map((contrib, i) => (
          <View
                  key={contrib.id}
            style={{
              flexDirection: "row",
              alignItems: "center",
                    justifyContent: 'space-between',
                    marginBottom: i !== contributions.length - 1 && i !== 4 ? SPACING.md : 0,
                    paddingBottom: i !== contributions.length - 1 && i !== 4 ? SPACING.md : 0,
                    borderBottomWidth: i !== contributions.length - 1 && i !== 4 ? 1 : 0,
                    borderBottomColor: COLORS.border,
                  }}
                >
            <View>
                    <Text style={{ color: COLORS.text, fontSize: FONT_SIZES.md, fontWeight: '600' }}>
                      {FormatUtils.formatCurrency(contrib.amount, userProfile?.currency_code)}
              </Text>
                    <Text style={{ color: COLORS.textMuted, fontSize: FONT_SIZES.sm }}>
                      {FormatUtils.formatDate(contrib.date)}
              </Text>
            </View>
                  <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
          </View>
        ))}
      </View>
          </>
        )}

      {/* Delete Button */}
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDeleteGoal}>
        <Ionicons
          name="trash-outline"
            size={18}
            color={COLORS.danger}
            style={{ marginRight: SPACING.xs }}
          />
          <Text style={{ color: COLORS.danger, fontWeight: "600", fontSize: FONT_SIZES.md }}>
          Delete Goal
        </Text>
      </TouchableOpacity>

      {/* Add Contribution Button */}
        {goal.status === 'active' && (
          <TouchableOpacity
            style={styles.addBtn}
            activeOpacity={0.85}
            onPress={() => setShowContributionModal(true)}
          >
            <Text style={{ color: COLORS.surface, fontWeight: "600", fontSize: FONT_SIZES.lg }}>
          + Add Contribution
        </Text>
      </TouchableOpacity>
        )}
    </ScrollView>

      {/* Contribution Modal */}
      <Modal
        visible={showContributionModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowContributionModal(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.7)',
          justifyContent: 'center',
          padding: SPACING.xl,
        }}>
          <View style={{
            backgroundColor: COLORS.surface,
            borderRadius: BORDER_RADIUS.xl,
            padding: SPACING.xl,
            borderWidth: 1,
            borderColor: COLORS.border,
            shadowColor: "#000",
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 5,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.lg }}>
              <Text style={{ fontSize: FONT_SIZES.xl, fontWeight: '700', color: COLORS.text }}>
                Add Contribution
              </Text>
              <TouchableOpacity onPress={() => setShowContributionModal(false)}>
                <Ionicons name="close-circle" size={28} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <Text style={{ fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs, fontWeight: '600' }}>
              Amount ({userProfile?.currency_code || 'PKR'})
            </Text>
            <TextInput
              style={{
                borderWidth: 2,
                borderColor: COLORS.border,
                borderRadius: BORDER_RADIUS.md,
                padding: SPACING.md,
                fontSize: FONT_SIZES.lg,
                color: COLORS.text,
                marginBottom: SPACING.lg,
                backgroundColor: COLORS.background,
                fontWeight: '600',
              }}
              placeholder="0.00"
              keyboardType="numeric"
              value={contributionAmount}
              onChangeText={setContributionAmount}
              placeholderTextColor={COLORS.textMuted}
              autoFocus
            />

            <View style={{ flexDirection: 'row', gap: SPACING.md }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  padding: SPACING.md,
                  borderRadius: BORDER_RADIUS.md,
                  borderWidth: 2,
                  borderColor: COLORS.border,
                  alignItems: 'center',
                  backgroundColor: COLORS.background,
                }}
                onPress={() => setShowContributionModal(false)}
              >
                <Text style={{ color: COLORS.text, fontWeight: '600', fontSize: FONT_SIZES.md }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flex: 1,
                  padding: SPACING.md,
                  borderRadius: BORDER_RADIUS.md,
                  backgroundColor: COLORS.primary,
                  alignItems: 'center',
                  shadowColor: COLORS.primary,
                  shadowOpacity: 0.3,
                  shadowRadius: 4,
                  elevation: 2,
                }}
                onPress={handleAddContribution}
                disabled={contributing}
              >
                {contributing ? (
                  <ActivityIndicator color={COLORS.surface} />
                ) : (
                  <Text style={{ color: COLORS.surface, fontWeight: '700', fontSize: FONT_SIZES.md }}>Add</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
