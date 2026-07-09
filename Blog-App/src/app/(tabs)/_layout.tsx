import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#0F172A" } }}
    >
      <Stack.Screen name="index" options={{ title: "Home" }} />
    </Stack>
  )
}
