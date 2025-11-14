import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BORDER_RADIUS, FONT_SIZES, SPACING } from "../../constants/theme";
import { useTheme } from "../../contexts/ThemeContext";
import { useGoals } from "../../hooks/useGoals";
import Logger from "../../utils/logger";
import { ValidationUtils } from "../../utils/validation";

const CATEGORIES = [
  { key: 'housing', label: 'Housing', icon: 'home' },
  { key: 'business', label: 'Business', icon: 'briefcase' },
  { key: 'travel', label: 'Travel', icon: 'airplane' },
  { key: 'savings', label: 'Savings', icon: 'wallet' },
  { key: 'personal', label: 'Personal', icon: 'person' },
  { key: 'education', label: 'Education', icon: 'school' },
  { key: 'religious', label: 'Religious', icon: 'heart' },
];

export default function NewGoalScreen() {
  const router = useRouter();
  const { colors: COLORS, isDark } = useTheme();
  const { createGoal } = useGoals();
  const [loading, setLoading] = useState(false);
  
  // Form states
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [category, setCategory] = useState('');
  const [collectedAmount, setCollectedAmount] = useState('0');
  const [priority, setPriority] = useState('3');
  const [notes, setNotes] = useState('');
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const styles = {
    inputCard: {
      backgroundColor: COLORS.surface,
      borderRadius: BORDER_RADIUS.lg,
      padding: SPACING.lg,
      marginBottom: SPACING.md,
      borderWidth: 1,
      borderColor: COLORS.border,
      shadowColor: "#000",
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 3,
      elevation: 1,
    },
    label: {
      fontSize: FONT_SIZES.sm,
      fontWeight: "500",
      color: COLORS.textSecondary,
      marginBottom: SPACING.xs,
    },
    input: {
      borderWidth: 1,
      borderColor: COLORS.border,
      borderRadius: BORDER_RADIUS.md,
      padding: SPACING.md,
      fontSize: FONT_SIZES.md,
      color: COLORS.text,
      backgroundColor: COLORS.background,
    },
    textArea: {
      height: 100,
      textAlignVertical: 'top',
    },
    categoryChips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: SPACING.sm,
    },
    categoryChip: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      borderRadius: BORDER_RADIUS.full,
      borderWidth: 1,
      borderColor: COLORS.border,
      gap: SPACING.xs,
      backgroundColor: COLORS.background,
    },
    categoryChipActive: {
      backgroundColor: COLORS.primaryLight,
      borderColor: COLORS.primary,
    },
    categoryChipText: {
      fontSize: FONT_SIZES.sm,
      color: COLORS.text,
      fontWeight: '500',
    },
    categoryChipTextActive: {
      color: COLORS.primary,
      fontWeight: '600',
    },
    prioritySlider: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: SPACING.xs,
    },
    priorityButton: {
      flex: 1,
      paddingVertical: SPACING.sm,
      alignItems: 'center',
      borderRadius: BORDER_RADIUS.md,
      borderWidth: 1,
      borderColor: COLORS.border,
      backgroundColor: COLORS.background,
    },
    priorityButtonActive: {
      backgroundColor: COLORS.primaryLight,
      borderColor: COLORS.primary,
    },
    priorityButtonText: {
      fontSize: FONT_SIZES.sm,
      color: COLORS.text,
      fontWeight: '500',
    },
    priorityButtonTextActive: {
      color: COLORS.primary,
      fontWeight: '600',
    },
    submitButton: {
      backgroundColor: COLORS.primary,
      paddingVertical: SPACING.lg,
      borderRadius: BORDER_RADIUS.lg,
      alignItems: 'center',
      marginTop: SPACING.lg,
      shadowColor: COLORS.primary,
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 4,
    },
    submitButtonText: {
      color: COLORS.surface,
      fontSize: FONT_SIZES.lg,
      fontWeight: '700',
    },
  };

  const handleSaveGoal = async () => {
    // Validation
    if (!ValidationUtils.isRequired(title)) {
      Alert.alert('Validation Error', 'Please enter a goal title');
      return;
    }

    if (!ValidationUtils.isRequired(targetAmount) || isNaN(Number(targetAmount)) || Number(targetAmount) <= 0) {
      Alert.alert('Validation Error', 'Please enter a valid target amount');
      return;
    }

    if (category && !CATEGORIES.some(c => c.key === category)) {
      Alert.alert('Validation Error', 'Please select a valid category');
      return;
    }

    try {
      setLoading(true);

      const goalData = {
        title: title.trim(),
        target_amount: Number(targetAmount),
        collected_amount: Number(collectedAmount) || 0,
        category: category || null,
        target_date: targetDate || null,
        priority: Number(priority),
        notes: notes.trim() || null,
      };

      const { data, error } = await createGoal(goalData);

      if (error) {
        Alert.alert('Error', error);
        return;
      }

      Logger.info('Goal created successfully', { goalId: data.id });
      Alert.alert('Success', 'Goal created successfully!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      Logger.error('Error creating goal', {}, error);
      Alert.alert('Error', 'Failed to create goal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: SPACING.lg,
            paddingTop: SPACING.md,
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
              marginBottom: SPACING.xl,
            }}
          >
            <Text style={{ fontSize: FONT_SIZES.xxl, fontWeight: "700", color: COLORS.text }}>
              New Goal
            </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={COLORS.text} />
            </TouchableOpacity>
          </View>

          {/* Goal Name */}
          <View style={styles.inputCard}>
            <Text style={styles.label}>Goal Title *</Text>
            <TextInput
              placeholder="e.g., Trip to Japan"
              style={styles.input}
              value={title}
              onChangeText={setTitle}
              placeholderTextColor={COLORS.textMuted}
            />
          </View>

          {/* Target Amount */}
          <View style={styles.inputCard}>
            <Text style={styles.label}>Target Amount *</Text>
            <TextInput
              placeholder="5000"
              keyboardType="numeric"
              style={styles.input}
              value={targetAmount}
              onChangeText={setTargetAmount}
              placeholderTextColor={COLORS.textMuted}
            />
          </View>

          {/* Category */}
          <View style={styles.inputCard}>
            <Text style={styles.label}>Category</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={{ flexDirection: 'row', gap: SPACING.sm }}>
                {CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat.key}
                    onPress={() => setCategory(cat.key)}
                    style={{
                      paddingHorizontal: SPACING.md,
                      paddingVertical: SPACING.sm,
                      borderRadius: BORDER_RADIUS.lg,
                      backgroundColor: category === cat.key ? COLORS.primary : COLORS.surface,
                      borderWidth: 1,
                      borderColor: category === cat.key ? COLORS.primary : COLORS.border,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: SPACING.xs,
                    }}
                  >
                    <Ionicons
                      name={cat.icon}
                      size={16}
                      color={category === cat.key ? COLORS.surface : COLORS.textMuted}
                    />
                    <Text style={{
                      color: category === cat.key ? COLORS.surface : COLORS.text,
                      fontWeight: '600',
                    }}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Target Date */}
          <View style={styles.inputCard}>
            <Text style={styles.label}>Target Date (Optional)</Text>
            <TextInput
              placeholder="YYYY-MM-DD (e.g., 2025-12-31)"
              style={styles.input}
              value={targetDate}
              onChangeText={setTargetDate}
              placeholderTextColor={COLORS.textMuted}
            />
            <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>
              Format: YYYY-MM-DD
            </Text>
          </View>

          {/* Initial Saved Amount */}
          <View style={styles.inputCard}>
            <Text style={styles.label}>Initial Saved Amount</Text>
            <TextInput
              placeholder="0"
              keyboardType="numeric"
              style={styles.input}
              value={collectedAmount}
              onChangeText={setCollectedAmount}
              placeholderTextColor={COLORS.textMuted}
            />
          </View>

          {/* Priority */}
          <View style={styles.inputCard}>
            <Text style={styles.label}>Priority (1-5)</Text>
            <View style={{ flexDirection: 'row', gap: SPACING.sm }}>
              {[1, 2, 3, 4, 5].map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => setPriority(p.toString())}
                  style={{
                    flex: 1,
                    paddingVertical: SPACING.md,
                    borderRadius: BORDER_RADIUS.md,
                    backgroundColor: priority === p.toString() ? COLORS.primary : COLORS.surface,
                    borderWidth: 1,
                    borderColor: priority === p.toString() ? COLORS.primary : COLORS.border,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{
                    color: priority === p.toString() ? COLORS.surface : COLORS.text,
                    fontWeight: '600',
                  }}>
                    {p}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Notes */}
          <View style={styles.inputCard}>
            <Text style={styles.label}>Notes (Optional)</Text>
            <TextInput
              placeholder="Add any extra details..."
              style={[styles.input, { height: 100, textAlignVertical: "top" }]}
              multiline
              value={notes}
              onChangeText={setNotes}
              placeholderTextColor={COLORS.textMuted}
            />
          </View>

          {/* Save Button */}
          <TouchableOpacity
            onPress={handleSaveGoal}
            style={[styles.saveBtn, loading && { opacity: 0.6 }]}
            activeOpacity={0.8}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.surface} />
            ) : (
              <Text style={{ color: COLORS.surface, fontSize: FONT_SIZES.lg, fontWeight: "600" }}>
                Save Goal
              </Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
