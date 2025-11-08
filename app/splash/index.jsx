import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/onboarding/track-goals");
    }, 3000); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/icon.jpg")} 
        style={styles.icon}
        resizeMode="contain"
      />
      <Text style={styles.text}>Save Smarter. Reach Faster.</Text>

      <View style={styles.dotsContainer}>
        <View style={[styles.dot, styles.activeDot]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  icon: {
    width: 70,
    height: 70,
    tintColor: "#00C4A7",
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
    marginBottom: 15,
    textAlign: "center",
  },
  dotsContainer: {
    flexDirection: "row",
    marginTop: 5,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#C0F3EC",
  },
  activeDot: {
    backgroundColor: "#00C4A7",
  },
});
