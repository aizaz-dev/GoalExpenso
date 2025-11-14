import { View, Text } from "react-native";
import { useTheme } from "../contexts/ThemeContext";
import { BORDER_RADIUS, SPACING, FONT_SIZES } from "../constants/theme";

export default function SummaryCard({ label, value }) {
  const { colors: COLORS } = useTheme();
  
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.surface,
        paddingVertical: 18,
        paddingHorizontal: 14,
        borderRadius: BORDER_RADIUS.lg,
        marginHorizontal: SPACING.xs,
        alignItems: "center",
        borderWidth: 1,
        borderColor: COLORS.border,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 1,
      }}
    >
      <Text
        style={{
          color: COLORS.textMuted,
          fontSize: FONT_SIZES.sm,
          marginBottom: SPACING.xs,
          fontWeight: "500",
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          color: COLORS.text,
          fontSize: FONT_SIZES.xxl,
          fontWeight: "700",
        }}
      >
        {value}
      </Text>
    </View>
  );
}
