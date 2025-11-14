import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BORDER_RADIUS, FONT_SIZES, SHADOWS, SPACING } from "../../constants/theme";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useScreenTracking } from "../../hooks/useAnalytics";
import Logger from "../../utils/logger";
import { ValidationUtils } from "../../utils/validation";

export default function Login() {
  const router = useRouter();
  const { signIn } = useAuth();
  const { colors: COLORS } = useTheme();
  useScreenTracking('Login');
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    keyboardView: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: SPACING.xl,
    },
    backButton: {
      width: 40,
      height: 40,
      justifyContent: "center",
      marginTop: SPACING.sm,
      marginLeft: -SPACING.sm,
    },
    header: {
      marginTop: SPACING.xl,
      marginBottom: SPACING.xxxl,
    },
    title: {
      fontSize: FONT_SIZES.xxxl,
      fontWeight: "800",
      color: COLORS.text,
      marginBottom: SPACING.sm,
    },
    subtitle: {
      fontSize: FONT_SIZES.lg,
      color: COLORS.textSecondary,
    },
    form: {
      marginBottom: SPACING.xxl,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: COLORS.surface,
      borderRadius: BORDER_RADIUS.md,
      borderWidth: 1,
      borderColor: COLORS.border,
      paddingHorizontal: SPACING.lg,
      marginBottom: SPACING.sm,
    },
    inputError: {
      borderColor: COLORS.danger,
      backgroundColor: `${COLORS.danger}10`,
    },
    inputIcon: {
      marginRight: SPACING.md,
    },
    input: {
      flex: 1,
      paddingVertical: SPACING.lg,
      fontSize: FONT_SIZES.lg,
      color: COLORS.text,
    },
    eyeIcon: {
      padding: SPACING.sm,
    },
    errorText: {
      color: COLORS.danger,
      fontSize: FONT_SIZES.sm,
      marginTop: -SPACING.xs,
      marginBottom: SPACING.md,
      marginLeft: SPACING.xs,
    },
    forgotPassword: {
      alignSelf: "flex-end",
      marginTop: SPACING.sm,
      marginBottom: SPACING.xl,
    },
    forgotPasswordText: {
      fontSize: FONT_SIZES.sm,
      color: COLORS.primary,
      fontWeight: "600",
    },
    button: {
      backgroundColor: COLORS.primary,
      paddingVertical: SPACING.lg,
      borderRadius: BORDER_RADIUS.xxl,
      alignItems: "center",
      ...SHADOWS.md,
      marginBottom: SPACING.md,
    },
    buttonDisabled: {
      opacity: 0.6,
    },
    buttonText: {
      color: COLORS.surface,
      fontSize: FONT_SIZES.lg,
      fontWeight: "700",
    },
    footer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginTop: SPACING.xl,
    },
    footerText: {
      fontSize: FONT_SIZES.md,
      color: COLORS.textSecondary,
    },
    footerLink: {
      fontSize: FONT_SIZES.md,
      color: COLORS.primary,
      fontWeight: "700",
    },
  });

  const validateForm = () => {
    const newErrors = {};

    if (!ValidationUtils.isRequired(email)) {
      newErrors.email = "Email is required";
    } else if (!ValidationUtils.isValidEmail(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!ValidationUtils.isRequired(password)) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      Logger.warn('Login validation failed', { hasEmail: !!email, hasPassword: !!password });
      return;
    }

    setLoading(true);
    Logger.info('Login attempt started', { email });
    
    const { data, error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      Logger.logAuthError('login', error, { email });
      Alert.alert("Login Failed", error);
    } else {
      Logger.info('Login successful', { userId: data?.user?.id });
      router.replace("/(tabs)");
    }
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      // If can't go back, go to splash/onboarding
      router.replace('/splash');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Login to continue your journey</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <View style={[styles.inputContainer, errors.email && styles.inputError]}>
              <Ionicons
                name="mail-outline"
                size={20}
                color={errors.email ? COLORS.error : COLORS.textSecondary}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor={COLORS.textMuted}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors({ ...errors, email: null });
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                editable={!loading}
              />
            </View>
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

            <View style={[styles.inputContainer, errors.password && styles.inputError]}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={errors.password ? COLORS.error : COLORS.textSecondary}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={COLORS.textMuted}
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) setErrors({ ...errors, password: null });
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                editable={!loading}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            </View>
            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

            <TouchableOpacity
              style={styles.forgotPassword}
              onPress={() => Alert.alert("Reset Password", "Feature coming soon!")}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color={COLORS.surface} />
              ) : (
                <Text style={styles.buttonText}>Log In</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/auth/signup")}>
              <Text style={styles.footerLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}