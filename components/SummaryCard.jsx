import { View, Text } from "react-native";
import colors from "../constants/colors";

export default function SummaryCard({ label, value }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.surface,
        paddingVertical: 18,
        paddingHorizontal: 14,
        borderRadius: 14,
        marginHorizontal: 4,
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <Text
        style={{
          color: colors.textMuted,
          fontSize: 14,
          marginBottom: 4,
          fontWeight: "500",
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          color: colors.text,
          fontSize: 22,
          fontWeight: "700",
        }}
      >
        {value}
      </Text>
    </View>
  );
}
