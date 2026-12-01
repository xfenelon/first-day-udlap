import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../../constants/theme";
import { student } from "../../data/mock";
import { Task, loadTasks, saveTasks } from "../../data/tasks";

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Carga las tareas cada vez que entras a esta pantalla
  useFocusEffect(
    useCallback(() => {
      loadTasks().then(setTasks);
    }, [])
  );

  // Actualiza la pantalla y guarda en el celular
  function updateTasks(newTasks: Task[]) {
    setTasks(newTasks);
    saveTasks(newTasks);
  }

  function toggleTask(id: string) {
    updateTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id: string) {
    updateTasks(tasks.filter((t) => t.id !== id));
  }

  const doneCount = tasks.filter((t) => t.done).length;
  const progress = tasks.length > 0 ? doneCount / tasks.length : 0;

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Barra superior */}
        <View style={styles.topBar}>
          <Text style={styles.topBarText}>{student.id}</Text>
          
        </View>

        {/* Título y botón + */}
        <View style={styles.header}>
          <Text style={styles.title}>YOUR TASKS</Text>
          <Pressable
            onPress={() => router.push("/new-task")}
            style={styles.addButton}
            accessibilityRole="button"
            accessibilityLabel="Add a new task"
          >
            <Ionicons name="add-circle-outline" size={36} color={colors.text} />
          </Pressable>
        </View>

        {/* Barra de progreso */}
        <Text style={styles.progressText}>
          {doneCount} of {tasks.length} completed
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { flex: progress }]} />
          <View style={{ flex: 1 - progress }} />
        </View>

        {/* Lista de tareas */}
        <View style={styles.listBox}>
          {tasks.length === 0 ? (
            <Text style={styles.emptyText}>You don't have any homework 🎉</Text>
          ) : (
            tasks.map((task) => (
              <View key={task.id} style={styles.taskRow}>
                <Pressable
                  onPress={() => toggleTask(task.id)}
                  style={styles.checkArea}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: task.done }}
                  accessibilityLabel={task.title}
                >
                  <Ionicons
                    name={task.done ? "checkmark-circle" : "ellipse-outline"}
                    size={28}
                    color={task.done ? colors.success : colors.text}
                  />
                  <View style={styles.taskInfo}>
                    <Text style={[styles.taskTitle, task.done && styles.taskTitleDone]}>
                      {task.title}
                    </Text>
                    <Text style={styles.taskMeta}>
                      {task.subject} · {task.due}
                    </Text>
                  </View>
                </Pressable>

                                <Pressable
                  onPress={() => router.push({ pathname: "/new-task", params: { id: task.id } })}
                  style={styles.deleteButton}
                  accessibilityRole="button"
                  accessibilityLabel={`Edit ${task.title}`}
                >
                  <Ionicons name="create-outline" size={22} color={colors.text} />
                </Pressable>
                <Pressable
                  onPress={() => deleteTask(task.id)}
                  style={styles.deleteButton}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${task.title}`}
                >
                  <Ionicons name="trash-outline" size={22} color={colors.alert} />
                </Pressable>
              </View>
            ))
          )}

          <Image
            source={require("../../../assets/images/bear.png")}
            style={styles.bear}
            resizeMode="contain"
            accessibilityLabel="Bear mascot"
          />
        </View>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  title: { fontSize: 22, fontFamily: fonts.title, color: colors.text },
  addButton: { minWidth: 48, minHeight: 48, alignItems: "center", justifyContent: "center" },
  progressText: { fontSize: 14, fontFamily: fonts.regular, color: colors.text, marginTop: 8, marginBottom: 6 },
  progressTrack: {
    flexDirection: "row",
    height: 12,
    borderRadius: 6,
    backgroundColor: "#E4E4D4",
    overflow: "hidden",
  },
  progressFill: { backgroundColor: colors.success, borderRadius: 6 },
  listBox: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#CFCFC0",
    borderRadius: 16,
    padding: 12,
    backgroundColor: colors.background,
  },
  emptyText: { fontSize: 16, fontFamily: fonts.regular, color: colors.text, textAlign: "center", marginVertical: 16 },
  taskRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  checkArea: { flex: 1, flexDirection: "row", alignItems: "center", minHeight: 48 },
  taskInfo: { flex: 1, marginLeft: 10 },
  taskTitle: { fontSize: 16, fontFamily: fonts.regular, color: colors.text },
  taskTitleDone: { textDecorationLine: "line-through", color: "#8A8A8A" },
  taskMeta: { fontSize: 13, color: "#6B6B6B", marginTop: 2 },
  deleteButton: { minWidth: 44, minHeight: 44, alignItems: "center", justifyContent: "center" },
  bear: { width: 160, height: 180, alignSelf: "center", marginTop: 16 },
});