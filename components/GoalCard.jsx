import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../contexts/ThemeContext";
import { SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from "../constants/theme";

export default function GoalCard({
  title,
  target,
  saved,
  total,
  progress,
  icon,
}) {
  const { colors: COLORS } = useTheme();
  
  // Icon mapping for different goal categories
  const iconMap = {
    travel: "airplane-outline",
    car: "car-outline",
    home: "home-outline",
    housing: "home-outline",
    business: "briefcase-outline",
    savings: "wallet-outline",
    personal: "person-outline",
    education: "school-outline",
    religious: "heart-outline",
  };

  const iconName = iconMap[icon] || "flag-outline";

  return (
    <View
      style={{
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.sm,
      }}
    >
      {/* Header Row */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: SPACING.md,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: FONT_SIZES.lg, fontWeight: "700", color: COLORS.text, marginBottom: SPACING.xs }}>
            {title}
          </Text>
          <Text style={{ color: COLORS.textMuted, fontSize: FONT_SIZES.sm }}>
            Target: {target}
          </Text>
        </View>

        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: BORDER_RADIUS.full,
            backgroundColor: COLORS.primaryLight,
            alignItems: "center",
            justifyContent: "center",
            marginLeft: SPACING.md,
          }}
        >
          <Ionicons name={iconName} size={22} color={COLORS.primary} />
        </View>
      </View>

      {/* Progress bar */}
      <View
        style={{
          height: 8,
          backgroundColor: COLORS.border,
          borderRadius: BORDER_RADIUS.full,
          overflow: "hidden",
          marginBottom: SPACING.sm,
        }}
      >
        <View
          style={{
            width: `${Math.min(progress, 100)}%`,
            backgroundColor: COLORS.primary,
            height: "100%",
            borderRadius: BORDER_RADIUS.full,
          }}
        />
      </View>

      {/* Saved info */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, fontWeight: "600" }}>
          {saved} / {total}
        </Text>
        <Text style={{ color: COLORS.primary, fontSize: FONT_SIZES.sm, fontWeight: "700" }}>
          {Math.round(progress)}%
        </Text>
      </View>
    </View>
  );
}
