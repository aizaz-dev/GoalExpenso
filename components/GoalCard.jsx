import { View, Text } from "react-native";
import colors from "../constants/colors";
import { Ionicons } from "@expo/vector-icons";

export default function GoalCard({
  title,
  target,
  saved,
  total,
  progress,
  icon,
}) {
  // Expo icon mapping
  const iconMap = {
    travel: "airplane-outline",
    car: "car-outline",
    home: "home-outline",
  };

  const iconName = iconMap[icon] || "airplane-outline";

  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        marginBottom: 15,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      {/* Header Row */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <View>
          <Text style={{ fontSize: 16, fontWeight: "700", color: colors.text }}>
            {title}
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>
            Target: {target}
          </Text>
        </View>

        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: colors.primaryLight,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name={iconName} size={20} color={colors.primary} />
        </View>
      </View>

      {/* Progress bar */}
      <View
        style={{
          height: 8,
          backgroundColor: colors.primaryLight,
          borderRadius: 10,
          overflow: "hidden",
          marginBottom: 8,
        }}
      >
        <View
          style={{
            width: `${progress}%`,
            backgroundColor: colors.primary,
            height: "100%",
            borderRadius: 10,
          }}
        />
      </View>

      {/* Saved info */}
      <Text style={{ color: colors.textMuted, fontSize: 13 }}>
        ${saved.toLocaleString()} / ${total.toLocaleString()}
      </Text>
    </View>
  );
}
