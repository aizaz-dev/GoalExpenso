import React, { useState } from "react";
import { View, ScrollView, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Header from "../../components/Header";
import SummaryCard from "../../components/SummaryCard";
import GoalCard from "../../components/GoalCard";
import colors from "../../constants/colors";

export default function HomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Active");

  const tabs = ["Active", "Completed", "Upcoming"];

  const activeGoals = [
    { id: 1, title: "Vacation to Japan", target: "Dec 2024", saved: 5625, total: 7500 },
    { id: 2, title: "New Car Fund", target: "Jun 2025", saved: 1500, total: 5000 },
    { id: 3, title: "Home Downpayment", target: "Jan 2026", saved: 1375, total: 7500 },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: 50,
        paddingHorizontal: 16,
      }}
    >
      <Header title="Alex" />

      {/* Summary Section */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 12 }}>
        <SummaryCard label="Total Goals" value="12" />
        <SummaryCard label="Completed" value="5" />
      </View>

      {/* Total Saved Section */}
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 16,
          padding: 16,
          marginBottom: 20,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 4,
        }}
      >
        <Text style={{ fontSize: 14, color: colors.gray }}>Total Saved</Text>
        <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 6 }}>$8,500 / $15,000</Text>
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
              width: `${(8500 / 15000) * 100}%`,
              backgroundColor: colors.primary,
              borderRadius: 10,
            }}
          />
        </View>
      </View>

      {/* Tabs Section */}
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#E8F8F6",
          borderRadius: 20,
          padding: 4,
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: 16,
              backgroundColor: activeTab === tab ? "white" : "transparent",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: activeTab === tab ? colors.primary : colors.gray,
                fontWeight: "600",
              }}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Goals List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 10 }}>
          {activeTab} Goals
        </Text>

        {activeGoals.map((goal) => (
          <TouchableOpacity
            key={goal.id}
            onPress={() => router.push(`/goal/${goal.id}`)}
          >
            <GoalCard
              title={goal.title}
              target={goal.target}
              saved={goal.saved}
              total={goal.total}
              progress={(goal.saved / goal.total) * 100}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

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
          backgroundColor: colors.primary,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.3,
          shadowRadius: 6,
          elevation: 6,
        }}
      >
        <Text style={{ color: "white", fontSize: 34, fontWeight: "600", marginTop: -2 }}>
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
}
