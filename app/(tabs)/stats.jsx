import React, { useState, useEffect } from "react";
import { View, Text, Dimensions, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LineChart } from "react-native-chart-kit";
import { Ionicons } from "@expo/vector-icons";
import { useGoals } from "../../hooks/useGoals";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { FormatUtils } from "../../utils/format";
import { SPACING, FONT_SIZES, BORDER_RADIUS } from "../../constants/theme";

const screenWidth = Dimensions.get("window").width;

export default function GoalProgressScreen() {
  const { userProfile } = useAuth();
  const { colors: COLORS, isDark } = useTheme();
  const { goals, loading, stats } = useGoals();
  const [activeRange, setActiveRange] = useState("6M");

  // Dynamic styles based on theme
  const styles = {
    statCard: {
      flex: 1,
      backgroundColor: COLORS.surface,
      borderRadius: BORDER_RADIUS.lg,
      padding: SPACING.lg,
      alignItems: "center",
      marginRight: SPACING.sm,
      borderWidth: 1,
      borderColor: COLORS.border,
      shadowColor: "#000",
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 3,
      elevation: 1,
    },
    cardLabel: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs },
    cardValue: { fontSize: FONT_SIZES.xxl, fontWeight: "700", color: COLORS.text },
    cardChange: { color: COLORS.textMuted, fontSize: FONT_SIZES.xs, marginTop: SPACING.xs },
    chartCard: {
      backgroundColor: COLORS.surface,
      borderRadius: BORDER_RADIUS.lg,
      padding: SPACING.lg,
      marginBottom: SPACING.lg,
      borderColor: COLORS.border,
      borderWidth: 1,
      shadowColor: "#000",
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 3,
      elevation: 1,
    },
    chartTitle: { fontSize: FONT_SIZES.lg, fontWeight: "700", color: COLORS.text },
    chartValue: {
      fontSize: FONT_SIZES.xxl,
      fontWeight: "700",
      color: COLORS.text,
    },
    chartSub: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted, marginTop: 2 },
    dot: { width: 12, height: 12, borderRadius: 6, marginRight: SPACING.sm },
    legendRow: { 
      flexDirection: "row", 
      alignItems: "center", 
      marginVertical: SPACING.xs,
      paddingVertical: SPACING.xs,
    },
    legendText: { color: COLORS.text, fontSize: FONT_SIZES.sm },
  };

  // Calculate category distribution
  const getCategoryDistribution = () => {
    const categoryTotals = {};
    goals.forEach((goal) => {
      const cat = goal.category || 'other';
      if (!categoryTotals[cat]) {
        categoryTotals[cat] = 0;
      }
      categoryTotals[cat] += Number(goal.collected_amount);
    });

    const total = Object.values(categoryTotals).reduce((sum, val) => sum + val, 0);
    
    return Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? ((amount / total) * 100).toFixed(1) : 0,
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5); // Top 5 categories
  };

  // Calculate savings over time (mock data for now - would need transaction history)
  const getSavingsChartData = () => {
    // This is mock data - in a real app, you'd get this from transaction history
    const mockData = {
      "6M": {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        data: Array(6).fill(0).map((_, i) => stats.totalCollected * ((i + 1) / 6)),
        value: stats.totalCollected,
        change: stats.totalCollected * 0.2,
      },
      "1Y": {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        data: Array(12).fill(0).map((_, i) => stats.totalCollected * ((i + 1) / 12)),
        value: stats.totalCollected,
        change: stats.totalCollected * 0.35,
      },
      All: {
        labels: ["Start", "", "", "", "", "Now"],
        data: [0, stats.totalCollected * 0.2, stats.totalCollected * 0.4, stats.totalCollected * 0.6, stats.totalCollected * 0.8, stats.totalCollected],
        value: stats.totalCollected,
        change: stats.totalCollected,
      },
    };
    return mockData[activeRange];
  };

  const categoryData = getCategoryDistribution();
  const chartData = getSavingsChartData();
  const completionRate = stats.completionRate || 0;

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: SPACING.lg,
          paddingTop: SPACING.md,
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
            marginBottom: SPACING.xl,
          }}
        >
          <Text style={{ fontSize: FONT_SIZES.xl, fontWeight: "700", color: COLORS.text }}>
            Statistics
          </Text>
        </View>

        {/* Top Stats */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: SPACING.lg }}>
          <View style={styles.statCard}>
            <Text style={styles.cardLabel}>Total Saved</Text>
            <Text style={styles.cardValue}>
              {FormatUtils.formatCurrency(stats.totalCollected, userProfile?.currency_code)}
            </Text>
            <Text style={styles.cardChange}>
              {stats.activeGoals} active goals
            </Text>
          </View>
          <View style={[styles.statCard, { marginRight: 0 }]}>
            <Text style={styles.cardLabel}>% Towards Goals</Text>
            <Text style={styles.cardValue}>{completionRate.toFixed(0)}%</Text>
            <Text style={styles.cardChange}>
              {stats.completedGoals} completed
            </Text>
          </View>
        </View>

        {/* Savings Over Time */}
        <View style={styles.chartCard}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: SPACING.md,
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
              backgroundColor: activeRange === label ? COLORS.primaryLight : COLORS.surface,
              borderRadius: BORDER_RADIUS.md,
              paddingHorizontal: SPACING.sm,
              paddingVertical: 4,
              borderWidth: 1,
              borderColor: activeRange === label ? COLORS.primary : COLORS.border,
            }}
                >
                  <Text
                    style={{
                      fontSize: FONT_SIZES.xs,
                      fontWeight: "600",
                      color: activeRange === label ? COLORS.primary : COLORS.textMuted,
                    }}
                  >
                    {label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Text style={styles.chartValue}>
            {FormatUtils.formatCurrency(chartData.value, userProfile?.currency_code)}
          </Text>
          <Text style={styles.chartSub}>
            Total Saved <Text style={{ color: COLORS.success }}>
              +{FormatUtils.formatCurrency(chartData.change, userProfile?.currency_code)}
            </Text>
          </Text>

          {/* Chart */}
          <LineChart
            data={{
              labels: chartData.labels,
              datasets: [{ data: chartData.data.length > 0 ? chartData.data : [0] }],
            }}
            width={screenWidth - (SPACING.lg * 2) - 32}
            height={200}
            withInnerLines={false}
            withOuterLines={false}
            chartConfig={{
              backgroundColor: COLORS.surface,
              backgroundGradientFrom: COLORS.surface,
              backgroundGradientTo: COLORS.surface,
              color: (opacity = 1) => COLORS.primary,
              labelColor: (opacity = 1) => COLORS.textMuted,
              strokeWidth: 3,
              decimalPlaces: 0,
              propsForDots: { 
                r: "4",
                strokeWidth: 2,
                stroke: COLORS.primary,
                fill: COLORS.surface,
              },
              propsForBackgroundLines: {
                strokeWidth: 0,
              },
            }}
            bezier
            style={{ 
              marginTop: SPACING.md, 
              borderRadius: BORDER_RADIUS.lg,
            }}
          />
        </View>

        {/* Category Distribution */}
        <View style={styles.chartCard}>
          <Text style={[styles.chartTitle, { marginBottom: SPACING.md }]}>Top Categories</Text>

          {categoryData.length === 0 ? (
            <Text style={{ textAlign: 'center', color: COLORS.textMuted, marginVertical: SPACING.xl }}>
              No data yet. Start adding goals!
            </Text>
          ) : (
            <View>
              {categoryData.map((item, index) => {
                const colors = ['#00E0B8', '#A78BFA', '#FB923C', '#3B82F6', '#F472B6'];
                return (
                  <View key={item.category} style={styles.legendRow}>
                    <View style={[styles.dot, { backgroundColor: colors[index % colors.length] }]} />
                    <Text style={styles.legendText}>
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)} — {item.percentage}%
                    </Text>
                    <Text style={[styles.legendText, { marginLeft: 'auto' }]}>
                      {FormatUtils.formatCurrency(item.amount, userProfile?.currency_code)}
                    </Text>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        {/* Encouragement Card */}
        {completionRate > 50 && (
          <View
            style={{
              backgroundColor: COLORS.primaryLight,
              padding: SPACING.lg,
              borderRadius: BORDER_RADIUS.lg,
              alignItems: "center",
              marginBottom: 40,
              borderWidth: 1,
              borderColor: COLORS.primary,
            }}
          >
            <Ionicons name="trophy" size={32} color={COLORS.primary} />
            <Text
              style={{
                fontSize: FONT_SIZES.lg,
                fontWeight: "700",
                color: COLORS.text,
                marginTop: SPACING.sm,
              }}
            >
              You're doing great!
            </Text>
            <Text
              style={{
                color: COLORS.textSecondary,
                fontSize: FONT_SIZES.sm,
                textAlign: "center",
                marginTop: 4,
              }}
            >
              You're {completionRate.toFixed(0)}% of the way to your goals!
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
