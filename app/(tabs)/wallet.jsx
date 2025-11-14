import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../contexts/ThemeContext";
import { FONT_SIZES, SPACING } from "../../constants/theme";

export default function Wallet() {
  const { colors: COLORS } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: SPACING.xl,
    },
    icon: {
      marginBottom: SPACING.lg,
    },
    title: {
      fontSize: FONT_SIZES.xxl,
      fontWeight: "700",
      color: COLORS.text,
      marginBottom: SPACING.xs,
    },
    subtitle: {
      fontSize: FONT_SIZES.lg,
      color: COLORS.textSecondary,
    },
  });

  return (
    <View style={styles.container}>
      <Ionicons 
        name="wallet-outline" 
        size={64} 
        color={COLORS.primary} 
        style={styles.icon} 
      />
      <Text style={styles.title}>Wallet</Text>
      <Text style={styles.subtitle}>💳 Coming Soon</Text>
    </View>
  );
}
