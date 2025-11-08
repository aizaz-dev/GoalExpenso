import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function SeeProgress() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/images/progress.jpg")} style={styles.image} />
      <Text style={styles.title}>See your progress clearly</Text>
      <Text style={styles.subtitle}>
        Track every dollar saved and view your goals with simple charts.
      </Text>
      <TouchableOpacity style={styles.button} onPress={() => router.push("/onboarding/stay-motivated")}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
      <Text style={styles.skip} onPress={() => router.push("/auth/login")}>
        Skip
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
   container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff", padding: 24 },
  image: { width: 220, height: 200, resizeMode: "contain", marginBottom: 24 },
  title: { fontSize: 22, fontWeight: "700", textAlign: "center" },
  subtitle: { textAlign: "center", color: "#666", marginVertical: 10 },
  button: { backgroundColor: "#00C4A7", paddingVertical: 14, paddingHorizontal: 50, borderRadius: 30, marginTop: 20 },
  buttonText: { color: "#fff", fontWeight: "600" },
  skip: { marginTop: 12, color: "#888" },

});
