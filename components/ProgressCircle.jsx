import { View, Text } from "react-native";
import { Svg, Circle } from "react-native-svg";
import colors from "../constants/colors";

export default function ProgressCircle({ percentage = 75 }) {
  const radius = 60;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const progress = (percentage / 100) * circumference;

  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 25,
      }}
    >
      <Svg width={160} height={160}>
        <Circle
          cx="80"
          cy="80"
          r={radius}
          stroke={colors.primaryLight}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx="80"
          cy="80"
          r={radius}
          stroke={colors.primary}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          fill="none"
          rotation="-90"
          origin="80,80"
        />
      </Svg>
      <Text
        style={{
          position: "absolute",
          fontSize: 28,
          fontWeight: "700",
          color: colors.text,
        }}
      >
        {percentage}%
      </Text>
    </View>
  );
}
