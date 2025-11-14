import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Image, Animated } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../contexts/ThemeContext";
import { FONT_SIZES, SPACING } from "../../constants/theme";

export default function SplashScreen() {
  const router = useRouter();
  const { colors: COLORS } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Fade in and scale animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate after 2.5 seconds
    const timer = setTimeout(() => {
      router.replace("/onboarding");
    }, 2500);
    
    return () => clearTimeout(timer);
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: COLORS.primary,
    },
    content: {
      alignItems: "center",
    },
    icon: {
      width: 100,
      height: 100,
      tintColor: "#FFFFFF",
      marginBottom: SPACING.xl,
    },
    title: {
      fontSize: FONT_SIZES.xxxl,
      fontWeight: "800",
      color: "#FFFFFF",
      marginBottom: SPACING.sm,
      letterSpacing: 0.5,
    },
    tagline: {
      fontSize: FONT_SIZES.lg,
      fontWeight: "500",
      color: "#E0F7F5",
      textAlign: "center",
    },
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Image
          source={require("../../assets/images/icon.jpg")}
          style={styles.icon}
          resizeMode="contain"
        />
        <Text style={styles.title}>GoalExpenso</Text>
        <Text style={styles.tagline}>Save Smarter. Reach Faster.</Text>
      </Animated.View>
    </View>
  );
}
