import React, { useState } from "react";
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { SPACING, FONT_SIZES, BORDER_RADIUS } from "../../constants/theme";
import Logger from "../../utils/logger";

const CURRENCIES = [
  { code: 'PKR', name: 'Pakistani Rupee', symbol: '₨' },
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ' },
];

export default function ProfileSettings() {
  const router = useRouter();
  const { user, userProfile, signOut, updateUserProfile } = useAuth();
  const { isDark, colors: COLORS, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(userProfile?.full_name || '');

  const handleSaveProfile = async () => {
    if (!newName.trim()) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }

    try {
      setLoading(true);
      const { error } = await updateUserProfile({ full_name: newName.trim() });
      
      if (error) {
        Alert.alert('Error', error);
        return;
      }

      Alert.alert('Success', 'Profile updated successfully!');
      setEditingName(false);
    } catch (error) {
      Logger.error('Error updating profile', {}, error);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCurrencyChange = async (currencyCode) => {
    try {
      setLoading(true);
      const { error } = await updateUserProfile({ currency_code: currencyCode });
      
      if (error) {
        Alert.alert('Error', error);
        return;
      }

      Alert.alert('Success', 'Currency updated successfully!');
      setShowCurrencyModal(false);
    } catch (error) {
      Logger.error('Error updating currency', {}, error);
      Alert.alert('Error', 'Failed to update currency');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            const { error } = await signOut();
            if (error) {
              Alert.alert('Error', error);
            } else {
              router.replace('/auth/login');
            }
          },
        },
      ]
    );
  };

  const currentCurrency = CURRENCIES.find(c => c.code === userProfile?.currency_code) || CURRENCIES[0];
  const userInitials = userProfile?.full_name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: SPACING.lg,
          paddingTop: SPACING.md,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: SPACING.xl,
          }}
        >
          <Text
            style={{
              fontSize: FONT_SIZES.xl,
              fontWeight: "700",
              color: COLORS.text,
            }}
          >
            Profile & Settings
          </Text>
        </View>

        {/* Profile Avatar */}
        <View style={{ alignItems: "center", marginBottom: SPACING.xl }}>
          <View
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: COLORS.primaryLighter,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: SPACING.md,
            }}
          >
            <Text style={{ fontSize: 36, fontWeight: '700', color: COLORS.primary }}>
              {userInitials}
            </Text>
          </View>

          <Text
            style={{
              fontSize: FONT_SIZES.lg,
              fontWeight: "700",
              color: COLORS.text,
            }}
          >
            {userProfile?.full_name || 'User'}
          </Text>
          <Text
            style={{
              fontSize: FONT_SIZES.sm,
              color: COLORS.textMuted,
              marginTop: SPACING.xs,
            }}
          >
            {user?.email}
          </Text>
        </View>

        {/* Account Information */}
        <Text
          style={{
            fontSize: FONT_SIZES.md,
            fontWeight: "600",
            color: COLORS.text,
            marginBottom: SPACING.md,
          }}
        >
          Account Information
        </Text>

        <View
          style={{
            backgroundColor: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            marginBottom: SPACING.xl,
            borderWidth: 1,
            borderColor: COLORS.border,
            overflow: "hidden",
          }}
        >
          {/* Name */}
          <TouchableOpacity
            onPress={() => setEditingName(true)}
            style={{
              paddingHorizontal: SPACING.lg,
              paddingVertical: SPACING.md,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottomWidth: 1,
              borderColor: COLORS.border,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: COLORS.textSecondary,
                  fontSize: FONT_SIZES.xs,
                  marginBottom: 2,
                }}
              >
                Full Name
              </Text>
              <Text
                style={{
                  fontSize: FONT_SIZES.md,
                  fontWeight: "500",
                  color: COLORS.text,
                }}
              >
                {userProfile?.full_name || 'Not set'}
              </Text>
            </View>
            <Ionicons
              name="pencil"
              size={18}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>

          {/* Email */}
          <View
            style={{
              paddingHorizontal: SPACING.lg,
              paddingVertical: SPACING.md,
              borderBottomWidth: 1,
              borderColor: COLORS.border,
            }}
          >
            <Text
              style={{
                color: COLORS.textSecondary,
                fontSize: FONT_SIZES.xs,
                marginBottom: 2,
              }}
            >
              Email
            </Text>
            <Text
              style={{
                fontSize: FONT_SIZES.md,
                fontWeight: "500",
                color: COLORS.text,
              }}
            >
              {user?.email}
            </Text>
          </View>

          {/* Currency */}
          <TouchableOpacity
            onPress={() => setShowCurrencyModal(true)}
            style={{
              paddingHorizontal: SPACING.lg,
              paddingVertical: SPACING.md,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View>
              <Text
                style={{
                  color: COLORS.textSecondary,
                  fontSize: FONT_SIZES.xs,
                  marginBottom: 2,
                }}
              >
                Default Currency
              </Text>
              <Text
                style={{
                  fontSize: FONT_SIZES.md,
                  fontWeight: "500",
                  color: COLORS.text,
                }}
              >
                {currentCurrency.code} ({currentCurrency.symbol})
              </Text>
            </View>
            <Ionicons
              name="chevron-forward-outline"
              size={18}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        </View>

        {/* Preferences */}
        <Text
          style={{
            fontSize: FONT_SIZES.md,
            fontWeight: "600",
            color: COLORS.text,
            marginBottom: SPACING.md,
          }}
        >
          Preferences
        </Text>

        <View
          style={{
            backgroundColor: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            paddingVertical: SPACING.md,
            paddingHorizontal: SPACING.lg,
            marginBottom: SPACING.xl,
            borderWidth: 1,
            borderColor: COLORS.border,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: FONT_SIZES.md, color: COLORS.text }}>Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: "#D1D5DB", true: COLORS.primaryLight }}
            thumbColor={isDark ? COLORS.primary : "#f4f3f4"}
          />
        </View>

        {/* Logout */}
        <TouchableOpacity
          onPress={handleLogout}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            padding: SPACING.md,
            backgroundColor: COLORS.surface,
            borderRadius: BORDER_RADIUS.md,
            borderWidth: 1,
            borderColor: COLORS.error,
          }}
        >
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text
            style={{
              color: COLORS.error,
              fontWeight: "600",
              marginLeft: SPACING.sm,
              fontSize: FONT_SIZES.md,
            }}
          >
            Logout
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Edit Name Modal */}
      <Modal
        visible={editingName}
        transparent
        animationType="slide"
        onRequestClose={() => setEditingName(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          justifyContent: 'center',
          padding: SPACING.xl,
        }}>
          <View style={{
            backgroundColor: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            padding: SPACING.xl,
          }}>
            <Text style={{ fontSize: FONT_SIZES.xl, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.lg }}>
              Edit Name
            </Text>

            <Text style={{ fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs }}>
              Full Name
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: COLORS.border,
                borderRadius: BORDER_RADIUS.md,
                padding: SPACING.md,
                fontSize: FONT_SIZES.md,
                color: COLORS.text,
                marginBottom: SPACING.lg,
              }}
              placeholder="Enter your full name"
              value={newName}
              onChangeText={setNewName}
              placeholderTextColor={COLORS.textMuted}
            />

            <View style={{ flexDirection: 'row', gap: SPACING.md }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  padding: SPACING.md,
                  borderRadius: BORDER_RADIUS.md,
                  borderWidth: 1,
                  borderColor: COLORS.border,
                  alignItems: 'center',
                }}
                onPress={() => {
                  setEditingName(false);
                  setNewName(userProfile?.full_name || '');
                }}
              >
                <Text style={{ color: COLORS.text, fontWeight: '600' }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flex: 1,
                  padding: SPACING.md,
                  borderRadius: BORDER_RADIUS.md,
                  backgroundColor: COLORS.primary,
                  alignItems: 'center',
                }}
                onPress={handleSaveProfile}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={COLORS.surface} />
                ) : (
                  <Text style={{ color: COLORS.surface, fontWeight: '600' }}>Save</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Currency Modal */}
      <Modal
        visible={showCurrencyModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCurrencyModal(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          justifyContent: 'flex-end',
        }}>
          <View style={{
            backgroundColor: COLORS.surface,
            borderTopLeftRadius: BORDER_RADIUS.xl,
            borderTopRightRadius: BORDER_RADIUS.xl,
            padding: SPACING.xl,
            maxHeight: '70%',
          }}>
            <Text style={{ fontSize: FONT_SIZES.xl, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.lg }}>
              Select Currency
            </Text>

            <ScrollView>
              {CURRENCIES.map((currency) => (
                <TouchableOpacity
                  key={currency.code}
                  onPress={() => handleCurrencyChange(currency.code)}
                  style={{
                    paddingVertical: SPACING.md,
                    borderBottomWidth: 1,
                    borderBottomColor: COLORS.border,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                  disabled={loading}
                >
                  <View>
                    <Text style={{ fontSize: FONT_SIZES.md, fontWeight: '600', color: COLORS.text }}>
                      {currency.code} - {currency.name}
                    </Text>
                    <Text style={{ fontSize: FONT_SIZES.sm, color: COLORS.textMuted, marginTop: 2 }}>
                      Symbol: {currency.symbol}
                    </Text>
                  </View>
                  {userProfile?.currency_code === currency.code && (
                    <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              onPress={() => setShowCurrencyModal(false)}
              style={{
                marginTop: SPACING.lg,
                padding: SPACING.md,
                borderRadius: BORDER_RADIUS.md,
                borderWidth: 1,
                borderColor: COLORS.border,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: COLORS.text, fontWeight: '600' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
