import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../contexts/ThemeContext";
import { SPACING, FONT_SIZES, BORDER_RADIUS } from "../constants/theme";

export default function Header({ title = "User" }) {
  const { colors: COLORS } = useTheme();
  
  // Get first letter of name for avatar
  const firstLetter = title.charAt(0).toUpperCase();
  
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: SPACING.lg,
        marginTop: SPACING.sm,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View
          style={{
            width: 42,
            height: 42,
            borderRadius: BORDER_RADIUS.full,
            backgroundColor: COLORS.primaryLight,
            alignItems: "center",
            justifyContent: "center",
            marginRight: SPACING.md,
            borderWidth: 2,
            borderColor: COLORS.primary,
          }}
        >
          <Text style={{ fontWeight: "700", color: COLORS.primary, fontSize: FONT_SIZES.lg }}>
            {firstLetter}
          </Text>
        </View>
        <Text style={{ fontSize: FONT_SIZES.lg, fontWeight: "700", color: COLORS.text }}>
          Hello, {title}!
        </Text>
      </View>
      <TouchableOpacity
        style={{
          width: 40,
          height: 40,
          borderRadius: BORDER_RADIUS.full,
          backgroundColor: COLORS.surface,
          alignItems: "center",
          justifyContent: "center",
          borderWidth: 1,
          borderColor: COLORS.border,
        }}
      >
        <Ionicons name="notifications-outline" size={22} color={COLORS.text} />
      </TouchableOpacity>
    </View>
  );
}
