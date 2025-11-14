import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Animated,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../../contexts/ThemeContext";
import { FONT_SIZES, SPACING, BORDER_RADIUS, SHADOWS } from "../../constants/theme";
import Logger from "../../utils/logger";

const { width } = Dimensions.get("window");

const onboardingData = [
  {
    id: "1",
    image: require("../../assets/images/plant.jpg"),
    title: "Track your goals easily",
    subtitle: "Set and monitor your financial targets all in one place.",
  },
  {
    id: "2",
    image: require("../../assets/images/progress.jpg"),
    title: "See your progress clearly",
    subtitle: "Track every dollar saved and view your goals with simple charts.",
  },
  {
    id: "3",
    image: require("../../assets/images/motivation.jpg"),
    title: "Stay motivated",
    subtitle: "Keep your momentum with milestone tracking and celebration notifications.",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const { colors: COLORS } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const slidesRef = useRef(null);

  const viewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems[0]) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const scrollTo = () => {
    if (currentIndex < onboardingData.length - 1) {
      slidesRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      // Mark onboarding as completed
      AsyncStorage.setItem('@onboarding_completed', 'true').catch(err => 
        Logger.error('Failed to save onboarding status', {}, err)
      );
      Logger.info('Onboarding completed');
      router.replace("/auth/signup");
    }
  };

  const scrollBack = () => {
    if (currentIndex > 0) {
      slidesRef.current.scrollToIndex({ index: currentIndex - 1 });
    }
  };

  const renderItem = ({ item }) => (
    <View style={[styles.slide, { width }]}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    content: {
      flex: 1,
    },
    backButton: {
      position: "absolute",
      top: 10,
      left: SPACING.lg,
      width: 40,
      height: 40,
      justifyContent: "center",
      zIndex: 10,
    },
    dotsContainer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      height: 50,
      gap: SPACING.sm,
    },
    dot: {
      height: 8,
      borderRadius: 4,
      backgroundColor: COLORS.primary,
    },
    slide: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: SPACING.xl,
    },
    image: {
      width: 280,
      height: 280,
      resizeMode: "contain",
      marginBottom: SPACING.xxxl,
    },
    title: {
      fontSize: FONT_SIZES.xxl,
      fontWeight: "700",
      textAlign: "center",
      color: COLORS.text,
      marginBottom: SPACING.md,
    },
    subtitle: {
      fontSize: FONT_SIZES.lg,
      textAlign: "center",
      color: COLORS.textSecondary,
      lineHeight: 24,
      paddingHorizontal: SPACING.xl,
    },
    bottomSection: {
      paddingHorizontal: SPACING.xl,
      paddingBottom: SPACING.xxl,
      alignItems: "center",
    },
    button: {
      backgroundColor: COLORS.primary,
      paddingVertical: SPACING.lg,
      paddingHorizontal: 60,
      borderRadius: BORDER_RADIUS.xxl,
      width: "100%",
      alignItems: "center",
      ...SHADOWS.md,
    },
    buttonText: {
      color: COLORS.surface,
      fontWeight: "700",
      fontSize: FONT_SIZES.lg,
    },
    skip: {
      marginTop: SPACING.lg,
      color: COLORS.primary,
      fontSize: FONT_SIZES.md,
      fontWeight: "600",
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Back Button - Only show after first screen */}
        {currentIndex > 0 && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={scrollBack}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
        )}

        {/* Progress Dots */}
        <View style={styles.dotsContainer}>
          {onboardingData.map((_, index) => {
            const inputRange = [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ];

            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 24, 8],
              extrapolate: "clamp",
            });

            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.3, 1, 0.3],
              extrapolate: "clamp",
            });

            return (
              <Animated.View
                key={index}
                style={[
                  styles.dot,
                  {
                    width: dotWidth,
                    opacity,
                  },
                ]}
              />
            );
          })}
        </View>

        {/* Slides */}
        <FlatList
          data={onboardingData}
          renderItem={renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          bounces={false}
          keyExtractor={(item) => item.id}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          scrollEventThrottle={32}
          onViewableItemsChanged={viewableItemsChanged}
          viewabilityConfig={viewConfig}
          ref={slidesRef}
        />

        {/* Bottom Actions */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.button}
            onPress={scrollTo}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {currentIndex === onboardingData.length - 1
                ? "Get Started"
                : "Continue"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.replace("/auth/login")}>
            <Text style={styles.skip}>
              {currentIndex === onboardingData.length - 1
                ? "Already have an account? Login"
                : "Skip"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

