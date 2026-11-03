import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
            <Stack.Screen name="new-task" options={{ presentation: "modal" }} />
      <Stack.Screen name="search" />
      <Stack.Screen name="navigate" />
      <Stack.Screen name="info" />
      <Stack.Screen name="category" />
    </Stack>
  );
}