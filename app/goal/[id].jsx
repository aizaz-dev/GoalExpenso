import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import ProgressCircle from "../../components/ProgressCircle";
import colors from "../../constants/colors";

export default function GoalDetailScreen() {
  const router = useRouter();

  const milestones = [
    { text: "Saved first $100", date: "January 15, 2024", done: true },
    { text: "Reached 50%", date: "July 22, 2024", done: true },
    { text: "Goal Achieved!", date: "Upcoming", done: false },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 80,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "700", color: colors.text }}>
          New Car Fund
        </Text>
        <TouchableOpacity>
          <Ionicons name="pencil-outline" size={20} color={colors.textMuted} />
        </TouchableOpacity>
      </View>

      {/* Progress Circle */}
      <View style={{ alignItems: "center", marginBottom: 25 }}>
        <ProgressCircle percentage={75} size={130} />
      </View>

      {/* Stats Cards */}
      <View style={styles.card}>
        <Text style={styles.label}>Target</Text>
        <Text style={styles.value}>$20,000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Saved</Text>
        <Text style={[styles.value, { color: colors.primary }]}>$15,000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Remaining</Text>
        <Text style={styles.value}>$5,000</Text>
      </View>

      {/* Milestones */}
      <Text style={styles.sectionTitle}>Your Milestones</Text>

      <View style={styles.milestoneCard}>
        {milestones.map((m, i) => (
          <View
            key={i}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: i !== milestones.length - 1 ? 12 : 0,
            }}
          >
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                borderWidth: 2,
                borderColor: m.done ? colors.primary : colors.border,
                backgroundColor: m.done ? colors.primary : "transparent",
                marginRight: 10,
              }}
            />
            <View>
              <Text style={{ color: colors.text, fontSize: 14 }}>
                {m.text}
              </Text>
              <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                {m.date}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Quote Box */}
      <View style={styles.quoteBox}>
        <Text style={{ fontSize: 28, color: colors.primary, marginBottom: 4 }}>
          “
        </Text>
        <Text
          style={{
            fontStyle: "italic",
            color: colors.text,
            fontSize: 14,
            lineHeight: 20,
          }}
        >
          The best way to predict the future is to create it.
        </Text>
        <Text
          style={{
            alignSelf: "flex-end",
            color: colors.textMuted,
            fontSize: 12,
            marginTop: 8,
          }}
        >
          — Peter Drucker
        </Text>
      </View>

      {/* Delete Button */}
      <TouchableOpacity style={styles.deleteBtn}>
        <Ionicons
          name="trash-outline"
          size={16}
          color={colors.danger}
          style={{ marginRight: 6 }}
        />
        <Text style={{ color: colors.danger, fontWeight: "600" }}>
          Delete Goal
        </Text>
      </TouchableOpacity>

      {/* Add Contribution Button */}
      <TouchableOpacity style={styles.addBtn} activeOpacity={0.85}>
        <Text
          style={{
            color: "#FFF",
            fontWeight: "600",
            fontSize: 16,
          }}
        >
          + Add Contribution
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = {
  card: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    marginVertical: 6,
  },
  label: { color: colors.textMuted, fontSize: 13 },
  value: { color: colors.text, fontSize: 18, fontWeight: "600" },
  sectionTitle: {
    marginTop: 28,
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 10,
    color: colors.text,
  },
  milestoneCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  quoteBox: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 30,
  },
  deleteBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  addBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#00C2A8",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
};
