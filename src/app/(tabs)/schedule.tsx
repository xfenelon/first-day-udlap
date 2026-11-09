import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../../constants/theme";
import { student } from "../../data/mock";
import { classes, ClassItem, DAY_LABELS, DAY_NAMES, formatTime } from "../../data/schedule";

// Rango del calendario: de 8:00 a 18:00
const START_HOUR = 8;
const END_HOUR = 18;
const HOUR_HEIGHT = 36; // alto de cada hora en pixeles
const HOURS = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => START_HOUR + i);

export default function ScheduleScreen() {
  const [selected, setSelected] = useState<ClassItem | null>(classes[0]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Barra superior */}
        <View style={styles.topBar}>
          <Text style={styles.topBarText}>{student.id}</Text>
          <Ionicons name="battery-half-outline" size={22} color={colors.text} />
        </View>

        <Text style={styles.title}>MY SCHEDULE</Text>

        {/* Calendario */}
        <View style={styles.calendar}>
          {/* Encabezado con los días */}
          <View style={styles.headerRow}>
            <View style={styles.hourCol} />
            {DAY_LABELS.map((day) => (
              <Text key={day} style={styles.dayLabel}>
                {day}
              </Text>
            ))}
          </View>

          <View style={styles.bodyRow}>
            {/* Columna de horas */}
            <View style={styles.hourCol}>
              {HOURS.map((h) => (
                <Text key={h} style={styles.hourLabel}>
                  {h}
                </Text>
              ))}
            </View>

            {/* Una columna por día */}
            {DAY_LABELS.map((day, dayIndex) => (
              <View key={day} style={styles.dayCol}>
                {/* Líneas de cada hora */}
                {HOURS.map((h) => (
                  <View key={h} style={styles.hourLine} />
                ))}

                {/* Bloques de clases de ese día */}
                {classes
                  .filter((c) => c.days.includes(dayIndex))
                  .map((c) => {
                    const isSelected = selected?.id === c.id;
                    return (
                      <Pressable
                        key={c.id}
                        onPress={() => setSelected(c)}
                        style={[
                          styles.classBlock,
                          {
                            top: (c.start - START_HOUR) * HOUR_HEIGHT,
                            height: (c.end - c.start) * HOUR_HEIGHT,
                            backgroundColor: c.color,
                          },
                          isSelected && styles.classBlockSelected,
                        ]}
                        accessibilityRole="button"
                        accessibilityLabel={`${c.name}, ${DAY_NAMES[dayIndex]}, ${formatTime(c.start)} to ${formatTime(c.end)}, room ${c.room}`}
                      >
                        <Text style={styles.blockText} numberOfLines={2}>
                          {c.room}
                        </Text>
                      </Pressable>
                    );
                  })}
              </View>
            ))}
          </View>
        </View>

        {/* Detalles de la clase seleccionada */}
        {selected ? (
          <View style={styles.detailCard}>
            <View style={[styles.colorTag, { backgroundColor: selected.color }]} />
            <Text style={styles.detailCode}>{selected.code}</Text>
            <Text style={styles.detailName}>{selected.name}</Text>

            <View style={styles.detailRow}>
              <Ionicons name="calendar-outline" size={18} color={colors.text} />
              <Text style={styles.detailText}>
                {selected.days.map((d) => DAY_NAMES[d]).join(" & ")}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="time-outline" size={18} color={colors.text} />
              <Text style={styles.detailText}>
                {formatTime(selected.start)} - {formatTime(selected.end)}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="location-outline" size={18} color={colors.text} />
              <Text style={styles.detailText}>Room {selected.room}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="person-outline" size={18} color={colors.text} />
              <Text style={styles.detailText}>
                {selected.professor} · Office {selected.office}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="mail-outline" size={18} color={colors.text} />
              <Text style={styles.detailText}>{selected.email}</Text>
            </View>

            <Pressable
              style={styles.goButton}
              onPress={() => router.push({ pathname: "/navigate", params: { id: selected.room } })}
              accessibilityRole="button"
            >
              <Ionicons name="navigate" size={18} color="#FFFFFF" />
              <Text style={styles.goButtonText}>Take me there</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.hint}>Tap a class to see its details</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  topBarText: { fontSize: 14, fontFamily: fonts.regular, color: colors.text },
  title: { fontSize: 22, fontFamily: fonts.title, color: colors.text, marginBottom: 12 },
  calendar: {
    borderWidth: 1.5,
    borderColor: colors.text,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    paddingVertical: 6,
    paddingRight: 4,
  },
  headerRow: { flexDirection: "row", marginBottom: 4 },
  bodyRow: { flexDirection: "row" },
  hourCol: { width: 28 },
  hourLabel: {
    height: HOUR_HEIGHT,
    fontSize: 11,
    color: colors.text,
    textAlign: "center",
  },
  dayLabel: {
    flex: 1,
    textAlign: "center",
    fontSize: 14,
    fontFamily: fonts.title,
    color: colors.text,
  },
  dayCol: {
    flex: 1,
    borderLeftWidth: 1,
    borderColor: "#DDDDDD",
    position: "relative",
  },
  hourLine: {
    height: HOUR_HEIGHT,
    borderTopWidth: 1,
    borderColor: "#EEEEEE",
  },
  classBlock: {
    position: "absolute",
    left: 2,
    right: 2,
    borderRadius: 6,
    padding: 3,
    justifyContent: "center",
  },
  classBlockSelected: { borderWidth: 2.5, borderColor: colors.alert },
  blockText: { fontSize: 10, fontFamily: fonts.semibold, color: colors.text, textAlign: "center" },
  detailCard: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.text,
    borderRadius: 14,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
  colorTag: { width: 40, height: 6, borderRadius: 3, marginBottom: 8 },
  detailCode: { fontSize: 14, color: "#6B6B6B" },
  detailName: { fontSize: 18, fontFamily: fonts.title, color: colors.text, marginBottom: 10 },
  detailRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  detailText: { fontSize: 15, fontFamily: fonts.regular, color: colors.text, marginLeft: 8, flexShrink: 1 },
  goButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
    backgroundColor: colors.success,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    minHeight: 44,
    marginTop: 14,
    gap: 6,
  },
  goButtonText: { color: "#FFFFFF", fontSize: 16, fontFamily: fonts.semibold },
  hint: { fontSize: 15, fontFamily: fonts.regular, color: colors.text, textAlign: "center", marginTop: 16 },
});