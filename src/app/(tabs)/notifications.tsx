import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/theme";

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", color: colors.text },
});