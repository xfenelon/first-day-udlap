import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../../constants/theme";
import { nextClass, student } from "../../data/mock";
import { Task, loadTasks } from "../../data/tasks";

export default function NotificationsScreen() {
  const [todayTasks, setTodayTasks] = useState<Task[]>([]);

  // Cada vez que entras, busca las tareas de hoy que no están hechas
  useFocusEffect(
    useCallback(() => {
      loadTasks().then((tasks) =>
        setTodayTasks(tasks.filter((t) => t.due === "Today" && !t.done))
      );
    }, [])
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Barra superior */}
        <View style={styles.topBar}>
          <Text style={styles.topBarText}>{student.id}</Text>
          <Ionicons name="battery-half-outline" size={22} color={colors.text} />
        </View>

        {/* NOW: siguiente clase */}
        <Text style={styles.sectionTitle}>NOW</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="alarm-outline" size={20} color={colors.alert} />
            <Text style={styles.cardLabel}>
              CLASS <Text style={styles.alertText}>in {nextClass.startsInMinutes} minutes</Text>
            </Text>
          </View>
          <Text style={styles.cardTitle}>{nextClass.course}</Text>
          <Text style={styles.cardText}>
            {nextClass.room} · {nextClass.time}
          </Text>
          <Pressable
            style={styles.goButton}
            onPress={() => router.push({ pathname: "/navigate", params: { id: nextClass.room } })}
            accessibilityRole="button"
          >
            <Text style={styles.goButtonText}>Go Now</Text>
          </Pressable>
        </View>

        {/* TODAY: tareas que vencen hoy */}
        <Text style={styles.sectionTitle}>TODAY</Text>
        {todayTasks.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardText}>No tasks due today 🎉</Text>
          </View>
        ) : (
          todayTasks.map((task) => (
            <View key={task.id} style={[styles.card, styles.taskCard]}>
              <View style={styles.row}>
                <Ionicons name="document-text-outline" size={20} color={colors.text} />
                <Text style={styles.cardLabel}>Task due today</Text>
              </View>
              <Text style={styles.cardTitle}>{task.title}</Text>
              <Text style={styles.cardText}>{task.subject}</Text>
            </View>
          ))
        )}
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
  sectionTitle: {
    fontSize: 18,
    fontFamily: fonts.title,
    color: colors.text,
    marginTop: 20,
    marginBottom: 10,
  },
  card: {
    borderWidth: 1,
    borderColor: colors.text,
    borderRadius: 14,
    padding: 14,
    backgroundColor: "#FFFFFF",
  },
  taskCard: { marginBottom: 10 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  cardLabel: { fontSize: 14, fontFamily: fonts.regular, color: colors.text, marginLeft: 6 },
  cardTitle: { fontSize: 16, fontFamily: fonts.semibold, color: colors.text },
  cardText: { fontSize: 15, fontFamily: fonts.regular, color: colors.text, marginTop: 2 },
  alertText: { color: colors.alert, fontFamily: fonts.semibold },
  goButton: {
    alignSelf: "flex-end",
    backgroundColor: colors.success,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 18,
    minHeight: 44,
    marginTop: 8,
  },
  goButtonText: { color: "#FFFFFF", fontSize: 16, fontFamily: fonts.semibold },
});