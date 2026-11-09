import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../constants/theme";
import { CATEGORIES, Category, photos, Place, places } from "../data/places";

// Tarjeta de un lugar: foto (o mockup), nombre, "Take me there" y galería opcional
function PlaceCard({ item }: { item: Place }) {
  const [open, setOpen] = useState(false);
  // Foto del lugar; si no tiene, usa la última foto de su ruta (la puerta del salón)
  const photo = photos[item.id] ?? item.steps[item.steps.length - 1]?.photo;

  return (
    <View style={styles.card}>
      {photo ? (
        <Image source={photo} style={styles.photo} resizeMode="cover" accessibilityLabel={`Photo of ${item.name}`} />
      ) : (
        <View style={styles.placeholder}>
          <Ionicons name={item.icon} size={40} color={colors.text} />
          <Text style={styles.placeholderText}>Photo coming soon</Text>
        </View>
      )}

      <View style={styles.cardBody}>
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <Text style={styles.cardText}>{item.description}</Text>
        </View>
        <Pressable
          onPress={() => router.push({ pathname: "/navigate", params: { id: item.id } })}
          style={styles.goButton}
          accessibilityRole="button"
          accessibilityLabel={`Take me to ${item.name}`}
        >
          <Ionicons name="navigate" size={16} color="#FFFFFF" />
          <Text style={styles.goButtonText}>Take me there</Text>
        </Pressable>
      </View>

      {/* Menú / reglamento */}
      {item.gallery && (
        <>
          <Pressable
            onPress={() => setOpen(!open)}
            style={styles.galleryButton}
            accessibilityRole="button"
            accessibilityState={{ expanded: open }}
          >
            <Ionicons name={open ? "chevron-up" : "document-text-outline"} size={18} color={colors.text} />
            <Text style={styles.galleryButtonText}>{open ? "Hide" : item.gallery.label}</Text>
          </Pressable>
          {open &&
            item.gallery.images.map((img, i) => (
              <Image
                key={i}
                source={img}
                style={styles.galleryImage}
                resizeMode="contain"
                accessibilityLabel={`${item.gallery?.label} ${i + 1}`}
              />
            ))}
        </>
      )}
    </View>
  );
}

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = (id && id in CATEGORIES ? id : "food") as Category;
  const info = CATEGORIES[category];
  const list = places.filter((p) => p.category === category);

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/home");
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Pressable onPress={goBack} style={styles.backButton} accessibilityRole="button" accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={26} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>{info.title}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.intro}>{info.intro}</Text>
        {list.map((item) => (
          <PlaceCard key={item.id} item={item} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 8 },
  backButton: { minWidth: 44, minHeight: 44, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontFamily: fonts.title, color: colors.text, marginLeft: 8, flexShrink: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  intro: { fontSize: 16, fontFamily: fonts.regular, color: colors.text, marginBottom: 14 },
  card: {
    borderWidth: 1,
    borderColor: "#CFCFC0",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    marginBottom: 14,
    overflow: "hidden",
  },
  photo: { width: "100%", height: 170 },
  placeholder: {
    height: 150,
    backgroundColor: "#ECECDC",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  placeholderText: { fontSize: 14, color: "#6B6B6B" },
  cardBody: { flexDirection: "row", alignItems: "center", padding: 12, gap: 10 },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 16, fontFamily: fonts.semibold, color: colors.text },
  cardText: { fontSize: 14, color: "#6B6B6B", marginTop: 2 },
  goButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.success,
    borderRadius: 10,
    paddingHorizontal: 12,
    minHeight: 44,
  },
  goButtonText: { color: "#FFFFFF", fontSize: 14, fontFamily: fonts.semibold },
  galleryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },
  galleryButtonText: { fontSize: 15, fontFamily: fonts.semibold, color: colors.text },
  galleryImage: { width: "100%", height: 420, backgroundColor: "#F4F4F4", marginBottom: 6 },
});