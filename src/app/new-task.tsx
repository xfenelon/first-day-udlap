import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../constants/theme";
import { loadTasks, saveTasks } from "../data/tasks";

// Opciones predefinidas (prevención de errores)
const SUBJECTS = ["HCI", "Calculus II", "Physics", "Databases", "Personal"];
const DUE_OPTIONS = ["Today", "Tomorrow", "This week"];

export default function NewTaskScreen() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [due, setDue] = useState("Today");

  // Solo se puede guardar si hay título y materia
  const canSave = title.trim() !== "" && subject !== "";

  // Regresa a Tasks. Si no hay pantalla anterior (abriste la URL directo), va a Tasks
  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/tasks");
    }
  }

  async function handleSave() {
    const tasks = await loadTasks();
    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      subject,
      due,
      done: false,
    };
    await saveTasks([...tasks, newTask]);
    goBack();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Encabezado con botón para cerrar */}
        <View style={styles.header}>
          <Text style={styles.title}>NEW TASK</Text>
          <Pressable
            onPress={() => goBack()}
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <Ionicons name="close" size={30} color={colors.text} />
          </Pressable>
        </View>

        {/* Título */}
        <Text style={styles.label}>What do you need to do?</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Read chapter 2"
          placeholderTextColor="#8A8A8A"
          accessibilityLabel="Task title"
        />

        {/* Materia */}
        <Text style={styles.label}>Subject</Text>
        <View style={styles.chips}>
          {SUBJECTS.map((option) => (
            <Pressable
              key={option}
              onPress={() => setSubject(option)}
              style={[styles.chip, subject === option && styles.chipSelected]}
              accessibilityRole="radio"
              accessibilityState={{ selected: subject === option }}
            >
              <Text style={[styles.chipText, subject === option && styles.chipTextSelected]}>
                {option}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Fecha */}
        <Text style={styles.label}>Due</Text>
        <View style={styles.chips}>
          {DUE_OPTIONS.map((option) => (
            <Pressable
              key={option}
              onPress={() => setDue(option)}
              style={[styles.chip, due === option && styles.chipSelected]}
              accessibilityRole="radio"
              accessibilityState={{ selected: due === option }}
            >
              <Text style={[styles.chipText, due === option && styles.chipTextSelected]}>
                {option}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Botón guardar */}
        <Pressable
          onPress={handleSave}
          disabled={!canSave}
          style={[styles.saveButton, !canSave && styles.saveButtonDisabled]}
          accessibilityRole="button"
        >
          <Text style={styles.saveButtonText}>Save task</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  title: { fontSize: 22, fontFamily: fonts.title, color: colors.text },
  closeButton: { minWidth: 48, minHeight: 48, alignItems: "center", justifyContent: "center" },
  label: { fontSize: 16, fontFamily: fonts.semibold, color: colors.text, marginTop: 20, marginBottom: 8 },
  input: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#D0D0D0",
    paddingHorizontal: 14,
    fontSize: 16,
    color: colors.text,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    paddingHorizontal: 16,
    minHeight: 44,
    justifyContent: "center",
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: colors.text,
    backgroundColor: "#FFFFFF",
  },
  chipSelected: { backgroundColor: colors.text },
  chipText: { fontSize: 15, fontFamily: fonts.regular, color: colors.text },
  chipTextSelected: { color: "#FFFFFF", fontFamily: fonts.semibold },
  saveButton: {
    marginTop: 32,
    backgroundColor: colors.success,
    borderRadius: 12,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonDisabled: { opacity: 0.4 },
  saveButtonText: { color: "#FFFFFF", fontSize: 17, fontFamily: fonts.semibold },
});