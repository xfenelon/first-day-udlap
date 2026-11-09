import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput
} from "react-native";
import { colors, fonts } from "../constants/theme";

export default function LoginScreen() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");

  // El botón solo se activa si los dos campos están llenos
  const canEnter = studentId.trim() !== "" && password.trim() !== "";

  function handleEnter() {
    router.replace("/home");
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Image
        source={require("../../assets/images/logo.png")}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="First Day UDLAP"
      />

      <Text style={styles.label}>Student ID</Text>
      <TextInput
        style={styles.input}
        value={studentId}
        onChangeText={setStudentId}
        keyboardType="number-pad"
        accessibilityLabel="Student ID"
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        accessibilityLabel="Password"
      />

      <Pressable
        style={[styles.button, !canEnter && styles.buttonDisabled]}
        onPress={handleEnter}
        disabled={!canEnter}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>ENTER</Text>
      </Pressable>

      <Image
        source={require("../../assets/images/bear-wave.gif")}
        style={styles.bear}
        resizeMode="contain"
        accessibilityLabel="Bear mascot waving"
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  logo: {
    width: 220,
    height: 90,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    width: "100%",
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#D0D0D0",
    paddingHorizontal: 14,
    fontSize: 16,
    color: colors.text,
  },
  button: {
    marginTop: 24,
    backgroundColor: colors.success,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 12,
    minHeight: 48,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: fonts.semibold,
  },
  bear: {
    width: 200,
    height: 220,
    marginTop: 24,
  },
});