import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const colors = {
  background: "#F9FAFB",
  text: "#111827",
  textMuted: "#6B7280",
  primary: "#23D2B0",
};

export default function Wallet() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
      }}
    >
      <Ionicons name="wallet-outline" size={64} color={colors.primary} style={{ marginBottom: 16 }} />
      <Text style={{ fontSize: 22, fontWeight: "700", color: colors.text, marginBottom: 6 }}>
        Wallet
      </Text>
      <Text style={{ fontSize: 16, color: colors.textMuted }}>💳 Coming Soon</Text>
    </View>
  );
}
