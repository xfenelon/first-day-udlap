import { Antonio_700Bold } from "@expo-google-fonts/antonio";
import { LexendDeca_400Regular, LexendDeca_600SemiBold } from "@expo-google-fonts/lexend-deca";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    LexendDeca_400Regular,
    LexendDeca_600SemiBold,
    Antonio_700Bold,
  });

  // Espera a que carguen las fuentes antes de mostrar la app
  if (!fontsLoaded) return null;

  return (
    <>
    <StatusBar style="dark" />
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
            <Stack.Screen name="new-task" options={{ presentation: "modal" }} />
      <Stack.Screen name="search" />
      <Stack.Screen name="navigate" />
       <Stack.Screen name="info" />
      <Stack.Screen name="category" />
      <Stack.Screen name="appearance" />
    </Stack>
    </>
  );
}