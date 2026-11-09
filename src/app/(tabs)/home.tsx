import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../../constants/theme";
import { exploreItems, nextClass, student } from "../../data/mock";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Barra superior: ID del estudiante y batería */}
        <View style={styles.topBar}>
          <Text style={styles.topBarText}>{student.id}</Text>
          <Ionicons name="battery-half-outline" size={22} color={colors.text} />
        </View>

        {/* Saludo del oso */}
        <View style={styles.greeting}>
          <Image
            source={require("../../../assets/images/bear-wave.gif")}
            style={styles.bear}
            resizeMode="contain"
            accessibilityLabel="Bear mascot"
          />
          <Text style={styles.greetingText}>
            Hi {student.name}! Where do you want to go today?
          </Text>
        </View>

               <Pressable style={styles.search} onPress={() => router.push("/search")} accessibilityRole="search">
          <Ionicons name="search" size={22} color={colors.text} />
          <Text style={styles.searchText}>Search a place ...</Text>
        </Pressable>

        {/* Siguiente clase */}
        <Text style={styles.sectionTitle}>Your Next Class</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            {nextClass.course} {nextClass.room}
          </Text>
          <Text style={styles.cardText}>
            Start <Text style={styles.alertText}>in {nextClass.startsInMinutes} min</Text>
          </Text>
          <Pressable
            style={styles.goButton}
            onPress={() => router.push({ pathname: "/navigate", params: { id: nextClass.room } })}
            accessibilityRole="button"
          >
            <Text style={styles.goButtonText}>Go Now</Text>
          </Pressable>
        </View>

        {/* Explore */}
        <Text style={styles.sectionTitle}>Explore</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {exploreItems.map((item) => (
            <Pressable
              key={item.id}
              style={styles.exploreItem}
              onPress={() => router.push({ pathname: "/category", params: { id: item.id } })}
              accessibilityRole="button"
            >
              <Image source={item.image} style={styles.exploreImage} />
              <Text style={styles.exploreLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  topBarText: {
    fontSize: 14,
    color: colors.text,
  },
  greeting: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  bear: {
    width: 80,
    height: 90,
  },
  greetingText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    marginLeft: 12,
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    borderWidth: 1.5,
    borderColor: colors.text,
    borderRadius: 14,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
  },
  searchText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#555555",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: fonts.title,
    color: colors.text,
    marginTop: 24,
    marginBottom: 10,
  },
  card: {
    borderWidth: 1,
    borderColor: colors.text,
    borderRadius: 14,
    padding: 14,
    backgroundColor: "#FFFFFF",
  },
  cardTitle: {
    fontSize: 16,
    color: colors.text,
  },
  cardText: {
    fontSize: 16,
    color: colors.text,
    marginTop: 4,
  },
  alertText: {
    color: colors.alert,
  },
  goButton: {
    alignSelf: "flex-end",
    backgroundColor: colors.success,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 18,
    minHeight: 44,
    marginTop: 8,
  },
  goButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: fonts.semibold,
  },
  exploreItem: {
    marginRight: 14,
    alignItems: "center",
  },
  exploreImage: {
    width: 150,
    height: 110,
    borderRadius: 14,
  },
  exploreLabel: {
    fontSize: 16,
    color: colors.text,
    marginTop: 6,
  },
});