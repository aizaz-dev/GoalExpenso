import { View, Text, Image, TouchableOpacity } from "react-native";
import colors from "../constants/colors";
import { Ionicons } from "@expo/vector-icons";


export default function Header({ title = "User" }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: colors.primaryLight,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
          }}
        >
          <Text style={{ fontWeight: "700", color: colors.primary }}>A</Text>
        </View>
        <Text style={{ fontSize: 18, fontWeight: "700", color: colors.text }}>
          Hello, {title}!
        </Text>
      </View>
<TouchableOpacity>
  <Ionicons name="notifications-outline" size={22} color={colors.text} />
</TouchableOpacity>
    </View>
  );
}
