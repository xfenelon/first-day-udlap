import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../../constants/theme";
import { student } from "../../data/mock";
import { resetTasks } from "../../data/tasks";

// Opciones de la lista (las mismas del prototipo)
const OPTIONS = [
  { id: "profile", label: "Your profile", icon: "person-circle-outline" },
  { id: "appearance", label: "Appearance", icon: "color-palette-outline" },
  { id: "notifications", label: "Notifications", icon: "notifications-outline" },
  { id: "about", label: "About", icon: "information-circle-outline" },
  { id: "confidentiality", label: "Confidentiality", icon: "shield-checkmark-outline" },
  { id: "help", label: "How to use the app?", icon: "help-circle-outline" },
  { id: "share", label: "Send the app to a friend", icon: "share-outline" },
] as const;

export default function SettingsScreen() {
  const [message, setMessage] = useState("");

  async function handlePress(id: string, label: string) {
    if (id === "share") {
      try {
        await Share.share({
          message: "I'm using First Day UDLAP to find my way around campus! 🐻",
        });
      } catch {
        setMessage("Sharing is not available on this device");
      }
      return;
    }
    // Estas opciones abren su pantalla de información
    if (["profile", "help", "confidentiality", "about"].includes(id)) {
      setMessage("");
      router.push({ pathname: "/info", params: { id } });
      return;
    }
    // El resto de opciones todavía no existen
    setMessage(`"${label}" is coming soon`);
  }

  async function handleLogout() {
    await resetTasks();
    router.replace("/");
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Barra superior */}
        <View style={styles.topBar}>
          <Text style={styles.topBarText}>{student.id}</Text>
          <Ionicons name="battery-half-outline" size={22} color={colors.text} />
        </View>

        <Text style={styles.title}>PARAMETERS</Text>

        {/* Tarjeta del estudiante */}
        <View style={styles.profileCard}>
          <Image
            source={require("../../../assets/images/bear.png")}
            style={styles.avatar}
            resizeMode="contain"
            accessibilityLabel="Bear mascot"
          />
          <View>
            <Text style={styles.profileName}>{student.name}</Text>
            <Text style={styles.profileId}>Student ID: {student.id}</Text>
          </View>
        </View>

        {/* Lista de opciones */}
        <View style={styles.list}>
          {OPTIONS.map((option, index) => (
            <Pressable
              key={option.id}
              onPress={() => handlePress(option.id, option.label)}
              style={[styles.row, index < OPTIONS.length - 1 && styles.rowBorder]}
              accessibilityRole="button"
            >
              <Ionicons name={option.icon} size={24} color={colors.text} />
              <Text style={styles.rowText}>{option.label}</Text>
              <Ionicons name="chevron-forward" size={20} color="#9A9A9A" />
            </Pressable>
          ))}
        </View>

        {/* Mensaje de "coming soon" */}
        {message !== "" && (
          <View style={styles.messageBox}>
            <Ionicons name="time-outline" size={20} color={colors.text} />
            <Text style={styles.messageText}>{message}</Text>
          </View>
        )}

        {/* Cerrar sesión */}
        <Pressable onPress={handleLogout} style={styles.logoutButton} accessibilityRole="button">
          <Ionicons name="log-out-outline" size={22} color={colors.alert} />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  topBarText: { fontSize: 14, fontFamily: fonts.regular, color: colors.text },
  title: { fontSize: 22, fontFamily: fonts.title, color: colors.text, marginBottom: 12 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.text,
    borderRadius: 14,
    padding: 12,
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
  },
  avatar: { width: 56, height: 60, marginRight: 12 },
  profileName: { fontSize: 18, fontFamily: fonts.title, color: colors.text },
  profileId: { fontSize: 14, color: "#6B6B6B", marginTop: 2 },
  list: {
    borderWidth: 1,
    borderColor: "#CFCFC0",
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 52,
    paddingHorizontal: 14,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  rowText: { flex: 1, fontSize: 16, fontFamily: fonts.regular, color: colors.text, marginLeft: 12 },
  messageBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#E8F4FA",
  },
  messageText: { fontSize: 15, fontFamily: fonts.regular, color: colors.text, marginLeft: 8, flexShrink: 1 },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.alert,
    backgroundColor: "#FFFFFF",
  },
  logoutText: { fontSize: 16, fontFamily: fonts.semibold, color: colors.alert, marginLeft: 8 },
});