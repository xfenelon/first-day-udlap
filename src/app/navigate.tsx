import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../constants/theme";
import { findPlace } from "../data/places";

export default function NavigateScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = findPlace(id ?? "");
  const [stepIndex, setStepIndex] = useState(0);
  const [arrived, setArrived] = useState(false);

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/home");
    }
  }

  function openMaps() {
    Linking.openURL(
      "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent("Universidad de las Américas Puebla")
    );
  }

  // Encabezado que se repite en todos los estados
  const header = (
    <View style={styles.header}>
      <Pressable onPress={goBack} style={styles.iconButton} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={26} color={colors.text} />
      </Pressable>
      <View style={styles.placeChip}>
        <Text style={styles.placeChipText}>{place?.name ?? id}</Text>
      </View>
      <View style={styles.iconButton} />
    </View>
  );

  // Caso 1: el lugar no existe o todavía no tiene ruta con fotos
  if (!place || place.steps.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        {header}
        <View style={styles.centered}>
          <Image source={require("../../assets/images/bear.png")} style={styles.bearMedium} resizeMode="contain" />
          <Text style={styles.bigText}>We're still mapping this route!</Text>
          <Text style={styles.smallText}>Meanwhile, you can open the campus in Google Maps.</Text>
          <Pressable onPress={openMaps} style={styles.secondaryButton} accessibilityRole="button">
            <Ionicons name="map-outline" size={20} color={colors.text} />
            <Text style={styles.secondaryButtonText}>Open Maps</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Caso 2: el estudiante ya llegó
  if (arrived) {
    return (
      <SafeAreaView style={styles.safe}>
        {header}
        <View style={styles.centered}>
          <Image source={require("../../assets/images/bear.png")} style={styles.bearBig} resizeMode="contain" />
          <Text style={styles.bigText}>You made it! 🎉</Text>
          <Text style={styles.smallText}>
            Welcome to {place.name}.{place.category === "classroom" ? " Have a great class!" : " Enjoy!"}
          </Text>
          <Pressable onPress={() => router.replace("/home")} style={styles.primaryButton} accessibilityRole="button">
            <Text style={styles.primaryButtonText}>Back to home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Caso 3: siguiendo la ruta paso a paso
  const step = place.steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === place.steps.length - 1;
  const firstClassIndex = place.steps.findIndex((s) => s.phase === "class");

  function foundBuilding() {
    if (firstClassIndex === -1) {
      setArrived(true);
    } else {
      setStepIndex(firstClassIndex);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      {header}
      <ScrollView contentContainerStyle={styles.content}>
        {/* Mapa */}
        {step.map && (
          <Image source={step.map} style={styles.map} resizeMode="cover" accessibilityLabel="Campus map" />
        )}

        {/* Foto del paso con flechas */}
        <View style={styles.photoBox}>
          {step.photo ? (
            <Image source={step.photo} style={styles.photo} resizeMode="cover" accessibilityLabel="Photo of this step" />
          ) : (
            <View style={styles.photoPlaceholder}>
              <Ionicons name="camera-outline" size={40} color={colors.text} />
              <Text style={styles.placeholderText}>Photo coming soon</Text>
            </View>
          )}
          {!isFirst && (
            <Pressable
              onPress={() => setStepIndex(stepIndex - 1)}
              style={[styles.arrow, styles.arrowLeft]}
              accessibilityRole="button"
              accessibilityLabel="Previous step"
            >
              <Ionicons name="arrow-back-circle" size={44} color="#FFFFFF" />
            </Pressable>
          )}
          {!isLast && (
            <Pressable
              onPress={() => setStepIndex(stepIndex + 1)}
              style={[styles.arrow, styles.arrowRight]}
              accessibilityRole="button"
              accessibilityLabel="Next step"
            >
              <Ionicons name="arrow-forward-circle" size={44} color="#FFFFFF" />
            </Pressable>
          )}
        </View>

        {/* Instrucción */}
        <Text style={styles.stepCounter}>
          Step {stepIndex + 1} of {place.steps.length}
        </Text>
        <Text style={styles.instruction}>{step.instruction}</Text>

        {/* Botones de abajo */}
        <View style={styles.bottomRow}>
          {step.phase === "building" || !place.floor ? (
            <Pressable onPress={openMaps} style={styles.secondaryButton} accessibilityRole="button">
              <Ionicons name="map-outline" size={20} color={colors.text} />
              <Text style={styles.secondaryButtonText}>Open Maps</Text>
            </Pressable>
          ) : (
            <View style={styles.floorTag}>
              <Ionicons name="layers-outline" size={20} color={colors.text} />
              <Text style={styles.secondaryButtonText}>{place.floor ?? "Inside"}</Text>
            </View>
          )}

          {step.phase === "building" ? (
            <Pressable onPress={foundBuilding} style={styles.primaryButton} accessibilityRole="button">
              <Text style={styles.primaryButtonText}>Found the building!</Text>
            </Pressable>
          ) : (
            <Pressable onPress={() => setArrived(true)} style={styles.primaryButton} accessibilityRole="button">
              <Text style={styles.primaryButtonText}>
                {place.category === "classroom" ? "Found the class!" : "I'm here!"}
              </Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  iconButton: { minWidth: 44, minHeight: 44, alignItems: "center", justifyContent: "center" },
  placeChip: {
    borderWidth: 1.5,
    borderColor: colors.text,
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 24,
    backgroundColor: "#FFFFFF",
  },
  placeChipText: { fontSize: 16, fontFamily: fonts.semibold, color: colors.text },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  map: { width: "100%", height: 170, borderRadius: 14 },
  photoBox: { marginTop: 10 },
  photo: { width: "100%", height: 230, borderRadius: 14 },
  photoPlaceholder: {
    width: "100%",
    height: 230,
    borderRadius: 14,
    backgroundColor: "#ECECDC",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  placeholderText: { fontSize: 14, color: "#6B6B6B" },
  arrow: { position: "absolute", bottom: 8, minWidth: 48, minHeight: 48, alignItems: "center", justifyContent: "center" },
  arrowLeft: { left: 8 },
  arrowRight: { right: 8 },
  stepCounter: { fontSize: 13, color: "#6B6B6B", marginTop: 12 },
  instruction: { fontSize: 17, fontFamily: fonts.regular, color: colors.text, marginTop: 4, lineHeight: 24 },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
    gap: 10,
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.text,
    backgroundColor: "#FFFFFF",
  },
  secondaryButtonText: { fontSize: 15, fontFamily: fonts.semibold, color: colors.text },
  floorTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  primaryButton: {
    flexShrink: 1,
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: colors.success,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: { color: "#FFFFFF", fontSize: 16, fontFamily: fonts.semibold },
  centered: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 12 },
  bearMedium: { width: 150, height: 170 },
  bearBig: { width: 200, height: 230 },
  bigText: { fontSize: 22, fontFamily: fonts.title, color: colors.text, textAlign: "center" },
  smallText: { fontSize: 16, fontFamily: fonts.regular, color: colors.text, textAlign: "center", marginBottom: 8 },
});