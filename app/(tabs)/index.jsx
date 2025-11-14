import React, { useState } from "react";
import { View, ScrollView, Text, TouchableOpacity, ActivityIndicator, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";
import SummaryCard from "../../components/SummaryCard";
import GoalCard from "../../components/GoalCard";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useGoals } from "../../hooks/useGoals";
import { FormatUtils } from "../../utils/format";
import { SPACING } from "../../constants/theme";
import Logger from "../../utils/logger";

export default function HomeScreen() {
  const router = useRouter();
  const { userProfile } = useAuth();
  const { colors: COLORS } = useTheme();
  const [activeTab, setActiveTab] = useState("active");
  // Get ALL goals for stats, not filtered
  const { goals: allGoals, loading, stats, refreshGoals } = useGoals();
  const [refreshing, setRefreshing] = useState(false);

  const tabs = [
    { key: "active", label: "Active" },
    { key: "completed", label: "Completed" },
    { key: "paused", label: "Paused" },
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshGoals();
    setRefreshing(false);
  };

  const getFilteredGoals = () => {
    return allGoals.filter((goal) => goal.status === activeTab);
  };

  const filteredGoals = getFilteredGoals();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <View style={{ flex: 1, paddingHorizontal: SPACING.lg }}>
        <Header title={userProfile?.full_name || "User"} />

        {/* Summary Section */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: SPACING.md }}>
          <SummaryCard label="Total Goals" value={stats.totalGoals.toString()} />
          <SummaryCard label="Completed" value={stats.completedGoals.toString()} />
        </View>

        {/* Total Saved Section */}
        <View
          style={{
            backgroundColor: COLORS.surface,
            borderRadius: 16,
            padding: SPACING.lg,
            marginBottom: SPACING.lg,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Text style={{ fontSize: 14, color: COLORS.textSecondary }}>Total Saved</Text>
          <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 6, color: COLORS.text }}>
            {FormatUtils.formatCurrency(stats.totalCollected, userProfile?.currency_code)} / {FormatUtils.formatCurrency(stats.totalTarget, userProfile?.currency_code)}
          </Text>
          <View
            style={{
              height: 8,
              backgroundColor: "#E8E8E8",
              borderRadius: 10,
            }}
          >
            <View
              style={{
                height: 8,
                width: `${Math.min(stats.completionRate, 100)}%`,
                backgroundColor: COLORS.primary,
                borderRadius: 10,
              }}
            />
          </View>
        </View>

        {/* Tabs Section */}
        <View
          style={{
            flexDirection: "row",
            backgroundColor: COLORS.primaryLighter,
            borderRadius: 20,
            padding: 4,
            justifyContent: "space-between",
            marginBottom: SPACING.lg,
          }}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={{
                flex: 1,
                paddingVertical: 8,
                borderRadius: 16,
                backgroundColor: activeTab === tab.key ? COLORS.surface : "transparent",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: activeTab === tab.key ? COLORS.primary : COLORS.textSecondary,
                  fontWeight: "600",
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Goals List */}
        {loading && !refreshing ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        ) : (
          <ScrollView 
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
            }
          >
            <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: SPACING.md, color: COLORS.text }}>
              {tabs.find(t => t.key === activeTab)?.label} Goals
            </Text>

            {filteredGoals.length === 0 ? (
              <View style={{ alignItems: 'center', marginTop: SPACING.xxxl }}>
                <Text style={{ color: COLORS.textMuted, fontSize: 16 }}>
                  No {activeTab} goals yet
                </Text>
                <Text style={{ color: COLORS.textMuted, fontSize: 14, marginTop: SPACING.sm }}>
                  Tap + to create your first goal
                </Text>
              </View>
            ) : (
              filteredGoals.map((goal) => (
                <TouchableOpacity
                  key={goal.id}
                  onPress={() => router.push(`/goal/${goal.id}`)}
                >
                  <GoalCard
                    title={goal.title}
                    target={goal.target_date ? new Date(goal.target_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'No deadline'}
                    saved={Number(goal.collected_amount)}
                    total={Number(goal.target_amount)}
                    progress={(Number(goal.collected_amount) / Number(goal.target_amount)) * 100}
                  />
                </TouchableOpacity>
              ))
            )}
            <View style={{ height: 100 }} />
          </ScrollView>
        )}

        {/* Floating Add Button (Bottom Right) */}
        <TouchableOpacity
          onPress={() => router.push("/goal/new")}
          style={{
            position: "absolute",
            bottom: 30,
            right: 25,
            width: 65,
            height: 65,
            borderRadius: 50,
            backgroundColor: COLORS.primary,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            elevation: 6,
          }}
        >
          <Text style={{ color: COLORS.surface, fontSize: 34, fontWeight: "600", marginTop: -2 }}>
            +
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
