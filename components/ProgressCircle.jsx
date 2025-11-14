import { View, Text } from "react-native";
import { Svg, Circle } from "react-native-svg";
import { useTheme } from "../contexts/ThemeContext";

export default function ProgressCircle({ percentage = 75, size = 160 }) {
  const { colors: COLORS } = useTheme();
  
  const svgSize = size;
  const radius = (size / 2) - 10;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const progress = (Math.min(percentage, 100) / 100) * circumference;
  const center = size / 2;

  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 25,
      }}
    >
      <Svg width={svgSize} height={svgSize}>
        {/* Background circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={COLORS.border}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={COLORS.primary}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          fill="none"
          rotation="-90"
          origin={`${center},${center}`}
        />
      </Svg>
      <Text
        style={{
          position: "absolute",
          fontSize: size * 0.175,
          fontWeight: "700",
          color: COLORS.primary,
        }}
      >
        {Math.round(percentage)}%
      </Text>
    </View>
  );
}
