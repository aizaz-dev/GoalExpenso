import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";

export default function NewGoalScreen() {
  const router = useRouter();
  const [isRecurring, setIsRecurring] = useState(false);

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 80, // ✅ Adds bottom spacing for professional feel
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 28,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "700", color: colors.text }}>
          New Goal
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Goal Name */}
      <View style={styles.inputCard}>
        <Text style={styles.label}>Goal Name</Text>
        <TextInput
          placeholder="e.g., Trip to Japan"
          style={styles.input}
          placeholderTextColor={colors.textMuted}
        />
      </View>

      {/* Target Amount */}
      <View style={styles.inputCard}>
        <Text style={styles.label}>Target Amount</Text>
        <TextInput
          placeholder="$ 5,000"
          keyboardType="numeric"
          style={styles.input}
          placeholderTextColor={colors.textMuted}
        />
      </View>

      {/* Target Date */}
      <View style={styles.inputCard}>
        <Text style={styles.label}>Target Date</Text>
        <Pressable
          style={[
            styles.input,
            {
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            },
          ]}
        >
          <Text style={{ color: colors.textMuted }}>Select a date</Text>
          <Ionicons name="calendar-outline" size={18} color={colors.textMuted} />
        </Pressable>
      </View>

      {/* Category */}
      <View style={styles.inputCard}>
        <Text style={styles.label}>Category</Text>
        <Pressable
          style={[
            styles.input,
            {
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            },
          ]}
        >
          <Text style={{ color: colors.textMuted }}>Select a category</Text>
          <Ionicons name="chevron-down" size={18} color={colors.textMuted} />
        </Pressable>
      </View>

      {/* Saved Amount */}
      <View style={styles.inputCard}>
        <Text style={styles.label}>Saved Amount</Text>
        <TextInput
          placeholder="$ 0"
          keyboardType="numeric"
          style={styles.input}
          placeholderTextColor={colors.textMuted}
        />
      </View>

      {/* Recurring Contribution */}
      <View style={styles.inputCard}>
        <View style={styles.switchRow}>
          <Text style={styles.label}>Set recurring contribution</Text>
          <Switch
            value={isRecurring}
            onValueChange={setIsRecurring}
            trackColor={{ false: "#E5E7EB", true: colors.primaryLight }}
            thumbColor={isRecurring ? colors.primary : "#FFF"}
          />
        </View>
      </View>

      {/* Notes */}
      <View style={styles.inputCard}>
        <Text style={styles.label}>Notes</Text>
        <TextInput
          placeholder="Add any extra details..."
          style={[styles.input, { height: 100, textAlignVertical: "top" }]}
          multiline
          placeholderTextColor={colors.textMuted}
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.saveBtn}
        activeOpacity={0.8}
      >
        <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
          Save Goal
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = {
  inputCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16, // ✅ Consistent spacing between cards
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#F9FAFB",
    color: "#111827",
    fontSize: 14,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  saveBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 24,
    shadowColor: "#00C2A8",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4, 
  },
};
