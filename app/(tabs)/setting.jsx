import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Switch,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const colors = {
  background: "#F9FAFB",
  surface: "#FFFFFF",
  border: "#E5E7EB",
  text: "#111827",
  textMuted: "#6B7280",
  primary: "#23D2B0",
  primaryLight: "#CFFAF3",
};

export default function ProfileSettings() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
        paddingTop: 50,
      }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <Ionicons
            name="arrow-back-outline"
            size={22}
            color={colors.text}
            style={{ marginRight: 8 }}
          />
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: colors.text,
            }}
          >
            Profile & Settings
          </Text>
        </View>

        {/* Profile Avatar */}
        <View style={{ alignItems: "center", marginBottom: 30 }}>
          <View
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: "#FFF6F0",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
              position: "relative",
            }}
          >
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/4139/4139981.png",
              }}
              style={{ width: 70, height: 70, borderRadius: 35 }}
            />
            <TouchableOpacity
              style={{
                position: "absolute",
                bottom: 2,
                right: 4,
                backgroundColor: colors.primary,
                width: 28,
                height: 28,
                borderRadius: 14,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#000",
                shadowOpacity: 0.15,
                shadowRadius: 3,
              }}
            >
              <Ionicons name="pencil" size={14} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: colors.text,
            }}
          >
            Aarav Sharma
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: colors.textMuted,
            }}
          >
            aarav.sharma@email.com
          </Text>
        </View>

        {/* Account Information */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: colors.text,
            marginBottom: 10,
          }}
        >
          Account Information
        </Text>

        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 16,
            marginBottom: 25,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: "hidden",
          }}
        >
          {[
            { label: "Name", value: "Aarav Sharma" },
            { label: "Email", value: "aarav.sharma@email.com" },
            { label: "Default Currency", value: "USD ($)" },
          ].map((item, i) => (
            <TouchableOpacity
              key={i}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 14,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottomWidth: i === 2 ? 0 : 1,
                borderColor: colors.border,
              }}
            >
              <View>
                <Text
                  style={{
                    color: colors.textMuted,
                    fontSize: 13,
                    marginBottom: 2,
                  }}
                >
                  {item.label}
                </Text>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "500",
                    color: colors.text,
                  }}
                >
                  {item.value}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward-outline"
                size={18}
                color={colors.textMuted}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Preferences */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: colors.text,
            marginBottom: 10,
          }}
        >
          Preferences
        </Text>

        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 16,
            paddingVertical: 14,
            paddingHorizontal: 16,
            marginBottom: 30,
            borderWidth: 1,
            borderColor: colors.border,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 15, color: colors.text }}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#D1D5DB", true: colors.primaryLight }}
            thumbColor={darkMode ? colors.primary : "#f4f3f4"}
          />
        </View>

        {/* Save Changes */}
        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            paddingVertical: 14,
            borderRadius: 12,
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 16 }}>
            Save Changes
          </Text>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          <Ionicons name="log-out-outline" size={20} color="red" />
          <Text
            style={{
              color: "red",
              fontWeight: "600",
              marginLeft: 6,
            }}
          >
            Logout
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
