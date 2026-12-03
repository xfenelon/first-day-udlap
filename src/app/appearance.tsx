// Parameters → Appearance: escoger el oso
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Bear from "../components/Bear";
import { colors, fonts } from "../constants/theme";
import { BEARS, setBear, useBear } from "../data/bear";

export default function AppearanceScreen() {
  const selected = useBear();

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/settings");
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={goBack} style={styles.backButton} accessibilityRole="button" accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={26} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>APPEARANCE</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* El oso escogido, grande */}
        <View style={styles.preview}>
          <Bear style={styles.previewBear} />
          <Text style={styles.previewText}>This is your campus buddy!</Text>
        </View>

        <Text style={styles.sectionTitle}>Choose your bear</Text>
        <View style={styles.grid}>
          {BEARS.map((bear) => {
            const isSelected = bear.id === selected;
            return (
              <Pressable
                key={bear.id}
                onPress={() => setBear(bear.id)}
                style={[styles.option, isSelected && styles.optionSelected]}
                accessibilityRole="radio"
                accessibilityState={{ selected: isSelected }}
                accessibilityLabel={bear.label}
              >
                <Image source={bear.image} style={styles.optionImage} resizeMode="contain" />
                <Text style={styles.optionLabel}>{bear.label}</Text>
                {isSelected && (
                  <Ionicons name="checkmark-circle" size={22} color={colors.success} style={styles.check} />
                )}
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 8 },
  backButton: { minWidth: 44, minHeight: 44, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontFamily: fonts.title, color: colors.text, marginLeft: 8 },
  content: { paddingHorizontal: 20, paddingBottom: 32 },
  preview: { alignItems: "center", marginTop: 8, marginBottom: 8 },
  previewBear: { width: 150, height: 170 },
  previewText: { fontSize: 16, fontFamily: fonts.regular, color: colors.text, marginTop: 6 },
  sectionTitle: { fontSize: 18, fontFamily: fonts.title, color: colors.text, marginTop: 20, marginBottom: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  option: {
    width: "31%",
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#E0E0D0",
    backgroundColor: "#FFFFFF",
  },
  optionSelected: { borderColor: colors.success, borderWidth: 3 },
  optionImage: { width: 70, height: 80 },
  optionLabel: { fontSize: 13, fontFamily: fonts.regular, color: colors.text, marginTop: 4, textAlign: "center" },
  check: { position: "absolute", top: 6, right: 6 },
  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#CFCFC0",
    backgroundColor: "#FFFFFF",
  },
  infoText: { flex: 1, fontSize: 15, fontFamily: fonts.regular, color: colors.text, lineHeight: 21 },
});