import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../constants/theme";
import { roomFromQuery } from "../data/campus";
import { places } from "../data/places";

export default function SearchScreen() {
  const [query, setQuery] = useState("");

  // Filtra mientras escribes
  const q = query.trim().toLowerCase().replace(/\s+/g, "");
  const found = places.filter(
    (p) =>
      p.name.toLowerCase().replace(/\s+/g, "").includes(q) ||
      p.description.toLowerCase().replace(/\s+/g, "").includes(q)
  );
  // Si escriben un salón sin foto (ej. "CN 111"), se genera su ruta
  const generated = roomFromQuery(query);
  const results =
     generated && found.length === 0
      ? [generated, ...found]
      : found;

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/home");
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Barra de búsqueda con botón de regresar */}
      <View style={styles.header}>
        <Pressable
          onPress={goBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={26} color={colors.text} />
        </Pressable>
        <View style={styles.search}>
          <Ionicons name="search" size={22} color={colors.text} />
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={setQuery}
            placeholder="Search a place ..."
            placeholderTextColor="#777777"
            autoFocus
            autoCorrect={false}
            returnKeyType="search"
            accessibilityLabel="Search a place"
          />
          {query !== "" && (
            <Pressable
              onPress={() => setQuery("")}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Ionicons name="close-circle" size={22} color="#9A9A9A" />
            </Pressable>
          )}
        </View>
      </View>

      {/* Resultados */}
      <FlatList
        data={results}
        keyExtractor={(p) => p.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => router.push({ pathname: "/navigate", params: { id: item.id } })}
            accessibilityRole="button"
          >
            <Ionicons name={item.icon} size={24} color={colors.text} />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowSub}>{item.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9A9A9A" />
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No places found for "{query}"</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  backButton: { minWidth: 44, minHeight: 44, alignItems: "center", justifyContent: "center" },
  search: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    borderWidth: 1.5,
    borderColor: colors.text,
    borderRadius: 14,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
    marginLeft: 4,
  },
  input: { flex: 1, fontSize: 16, fontFamily: fonts.regular, color: colors.text, marginLeft: 8, height: "100%" },
  list: { paddingHorizontal: 20, paddingBottom: 24 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0D0",
  },
  rowInfo: { flex: 1, marginLeft: 12 },
  rowTitle: { fontSize: 16, fontFamily: fonts.semibold, color: colors.text },
  rowSub: { fontSize: 13, color: "#6B6B6B", marginTop: 2 },
  empty: { fontSize: 15, fontFamily: fonts.regular, color: colors.text, textAlign: "center", marginTop: 24 },
});