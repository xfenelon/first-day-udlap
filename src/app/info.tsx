import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../constants/theme";
import { student } from "../data/mock";

type Item = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text: string;
};

type Page = {
  title: string;
  intro: string;
  items: Item[];
};

// Contenido de cada pantalla
const PAGES: Record<string, Page> = {
  profile: {
    title: "YOUR PROFILE",
    intro: "This is the information the app uses to personalize your first weeks.",
    items: [
      { icon: "person-outline", title: "Name", text: student.name },
      { icon: "card-outline", title: "Student ID", text: student.id },
      { icon: "school-outline", title: "Program", text: "Mechanical Engineering · 1st semester" },
      { icon: "home-outline", title: "Residential college", text: "Colegio Cain Murray" },
      { icon: "language-outline", title: "Language", text: "English" },
    ],
  },
  help: {
    title: "HOW TO USE THE APP",
    intro: "Hi! I'm your campus buddy. Here's how I can help you during your first weeks:",
    items: [
      {
        icon: "search-outline",
        title: "Find any place",
        text: "Tap \"Search a place\" on the main page and type a classroom code like CN220.",
      },
      {
        icon: "navigate-outline",
        title: "Follow the photos",
        text: "Use the arrows to go step by step. Tap \"Found the building!\" when you see it.",
      },
      {
        icon: "alarm-outline",
        title: "Never be late",
        text: "Your next class is always on the main page. Tap \"Go Now\" to get directions.",
      },
      {
        icon: "checkbox-outline",
        title: "Organize your homework",
        text: "Add tasks with the + button and check them when you finish.",
      },
      {
        icon: "fast-food-outline",
        title: "Explore the campus",
        text: "Discover where to eat, do sports or rest between classes.",
      },
    ],
  },
  confidentiality: {
    title: "CONFIDENTIALITY",
    intro: "Your privacy matters. This is how the app handles your information:",
    items: [
      {
        icon: "phone-portrait-outline",
        title: "Stored on your phone",
        text: "Your tasks are saved only on this device. They are never sent to any server.",
      },
      {
        icon: "location-outline",
        title: "No location tracking",
        text: "The app guides you with photos. It does not track where you are.",
      },
      {
        icon: "flask-outline",
        title: "Demo version",
        text: "This prototype uses sample data. No real university records are accessed.",
      },
    ],
  },
  about: {
    title: "ABOUT",
    intro:
      "First Day UDLAP helps new and international students feel confident on campus during their first weeks.",
    items: [
      { icon: "information-circle-outline", title: "Version", text: "1.0 · Prototype" },
      {
        icon: "people-outline",
        title: "Made by",
        text: "Sarah Cordary Soubeyran & Ximena Fenelón Radilla",
      },
      {
        icon: "book-outline",
        title: "Course",
        text: "LIS3032 Human-Computer Interaction · UDLAP · Fall 2026",
      },
    ],
  },
};

export default function InfoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const page = PAGES[id ?? ""] ?? PAGES.about;

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/settings");
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Pressable
          onPress={goBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={26} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>{page.title}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* El oso con la introducción */}
        <View style={styles.introBox}>
          <Image
            source={require("../../assets/images/bear.png")}
            style={styles.bear}
            resizeMode="contain"
            accessibilityLabel="Bear mascot"
          />
          <Text style={styles.introText}>{page.intro}</Text>
        </View>

        {/* Lista de puntos */}
        {page.items.map((item) => (
          <View key={item.title} style={styles.itemCard}>
            <Ionicons name={item.icon} size={26} color={colors.text} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemText}>{item.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  backButton: { minWidth: 44, minHeight: 44, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontFamily: fonts.title, color: colors.text, marginLeft: 8, flexShrink: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  introBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  bear: { width: 70, height: 80 },
  introText: { flex: 1, fontSize: 16, fontFamily: fonts.regular, color: colors.text, marginLeft: 12, lineHeight: 22 },
  itemCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#CFCFC0",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    backgroundColor: "#FFFFFF",
  },
  itemInfo: { flex: 1, marginLeft: 12 },
  itemTitle: { fontSize: 16, fontFamily: fonts.semibold, color: colors.text },
  itemText: { fontSize: 15, fontFamily: fonts.regular, color: colors.text, marginTop: 2, lineHeight: 21 },
});