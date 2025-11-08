import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
       <Stack.Screen name="splash/index" />
      {/* Onboarding screens */}
      <Stack.Screen name="onboarding/track-goals" />
      <Stack.Screen name="onboarding/see-progress" />
      <Stack.Screen name="onboarding/stay-motivated" />

      {/* Auth screens */}
      <Stack.Screen name="auth/login" />
      <Stack.Screen name="auth/signup" />

      {/* Tabs (main app) */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
