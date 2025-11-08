import React, { useState } from "react";
import { View, Text, Dimensions, ScrollView, TouchableOpacity } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";

const screenWidth = Dimensions.get("window").width;

export default function GoalProgressScreen() {
  // --- state to manage active range ---
  const [activeRange, setActiveRange] = useState("6M");

  // --- chart data variations ---
  const chartDataSets = {
    "6M": {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      data: [6000, 6900, 6200, 6500, 6000, 7250],
      value: "$8,150",
      change: "+$1,850",
    },
    "1Y": {
      labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      data: [5200, 5600, 5900, 6400, 7200, 8150],
      value: "$8,150",
      change: "+$2,950",
    },
    All: {
      labels: ["2020", "2021", "2022", "2023", "2024", "2025"],
      data: [2000, 4000, 5500, 7000, 7600, 8150],
      value: "$8,150",
      change: "+$6,150",
    },
  };

  const current = chartDataSets[activeRange];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 40,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 25,
        }}
      >
        <Ionicons name="arrow-back" size={22} color={colors.text} />
        <Text style={{ fontSize: 18, fontWeight: "700", color: colors.text }}>
          Goal Progress
        </Text>
        <Ionicons name="ellipsis-vertical" size={18} color={colors.textMuted} />
      </View>

      {/* Top Stats */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
        <View style={styles.statCard}>
          <Text style={styles.cardLabel}>Total Saved</Text>
          <Text style={styles.cardValue}>$8,150</Text>
          <Text style={styles.cardChange}>+5.2%</Text>
        </View>
        <View style={[styles.statCard, { marginRight: 0 }]}>
          <Text style={styles.cardLabel}>% Towards Goal</Text>
          <Text style={styles.cardValue}>81%</Text>
          <Text style={styles.cardChange}>+2.1%</Text>
        </View>
      </View>

      {/* Savings Over Time */}
      <View style={styles.chartCard}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Text style={styles.chartTitle}>Savings Over Time</Text>

          {/* Range Buttons */}
          <View style={{ flexDirection: "row", gap: 8 }}>
            {["6M", "1Y", "All"].map((label) => (
              <TouchableOpacity
                key={label}
                onPress={() => setActiveRange(label)}
                style={{
                  backgroundColor: activeRange === label ? "#D6FFF5" : colors.surface,
                  borderRadius: 10,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "600",
                    color: activeRange === label ? colors.primary : colors.textMuted,
                  }}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Text style={styles.chartValue}>{current.value}</Text>
        <Text style={styles.chartSub}>
          Last {activeRange} <Text style={{ color: "green" }}>{current.change}</Text>
        </Text>

        {/* Chart */}
        <LineChart
          data={{
            labels: current.labels,
            datasets: [{ data: current.data }],
          }}
          width={screenWidth - 60}
          height={200}
          withInnerLines={false}
          withOuterLines={false}
          chartConfig={{
            backgroundColor: colors.surface,
            backgroundGradientFrom: colors.surface,
            backgroundGradientTo: colors.surface,
            color: () => colors.primary,
            labelColor: () => colors.textMuted,
            strokeWidth: 3,
            decimalPlaces: 0,
            propsForDots: { r: "0" },
          }}
          bezier
          style={{ marginTop: 10, borderRadius: 16 }}
        />
      </View>

      {/* Category Distribution */}
      <View style={styles.chartCard}>
        <Text style={[styles.chartTitle, { marginBottom: 10 }]}>Category Distribution</Text>

        <View style={{ alignItems: "center" }}>
          <View
            style={{
              width: 160,
              height: 160,
              borderRadius: 80,
              borderWidth: 12,
              borderColor: "#00E0B8",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <View
              style={{
                position: "absolute",
                width: 160,
                height: 160,
                borderRadius: 80,
                borderTopColor: "#A78BFA",
                borderRightColor: "#A78BFA",
                borderLeftColor: "transparent",
                borderBottomColor: "transparent",
                borderWidth: 12,
                transform: [{ rotateZ: "120deg" }],
              }}
            />
            <View
              style={{
                position: "absolute",
                width: 160,
                height: 160,
                borderRadius: 80,
                borderTopColor: "#FB923C",
                borderRightColor: "#FB923C",
                borderLeftColor: "transparent",
                borderBottomColor: "transparent",
                borderWidth: 12,
                transform: [{ rotateZ: "200deg" }],
              }}
            />
            <Text style={{ fontWeight: "700", fontSize: 18, color: colors.text }}>
              $8.1k
            </Text>
          </View>

          <View style={{ marginTop: 20 }}>
            <View style={styles.legendRow}>
              <View style={[styles.dot, { backgroundColor: "#00E0B8" }]} />
              <Text style={styles.legendText}>Paycheck — 60%</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.dot, { backgroundColor: "#A78BFA" }]} />
              <Text style={styles.legendText}>Side Hustle — 25%</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.dot, { backgroundColor: "#FB923C" }]} />
              <Text style={styles.legendText}>Gift — 15%</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Encouragement Card */}
      <View
        style={{
          backgroundColor: "#CFFAF3",
          padding: 20,
          borderRadius: 16,
          alignItems: "center",
          marginBottom: 40,
        }}
      >
        <Ionicons name="star-outline" size={28} color={colors.primary} />
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: colors.text,
            marginTop: 8,
          }}
        >
          You’re doing great!
        </Text>
        <Text
          style={{
            color: colors.textMuted,
            fontSize: 13,
            textAlign: "center",
            marginTop: 4,
            marginBottom: 12,
          }}
        >
          Keep up the consistent saving!
        </Text>

        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            paddingHorizontal: 22,
            paddingVertical: 8,
            borderRadius: 20,
          }}
        >
          <Text style={{ color: "#FFF", fontWeight: "600" }}>View Tips</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = {
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardLabel: { fontSize: 14, color: colors.textMuted },
  cardValue: { fontSize: 20, fontWeight: "700", color: colors.text },
  cardChange: { color: "green", fontSize: 13 },
  chartCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderColor: colors.border,
    borderWidth: 1,
  },
  chartTitle: { fontSize: 16, fontWeight: "700", color: colors.text },
  chartValue: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },
  chartSub: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 6 },
  legendRow: { flexDirection: "row", alignItems: "center", marginVertical: 2 },
  legendText: { color: colors.textMuted, fontSize: 13 },
};
