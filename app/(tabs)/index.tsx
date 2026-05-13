import { View, Text, StyleSheet, StatusBar } from "react-native";

export default function HomeScreen(): JSX.Element {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.card}>
        <Text style={styles.title}>OLASENI OLUWATOMIWA RUN/CYB/22/13119🌟</Text>

        <Text style={styles.description}>
          Hot take wavestar is way better than mavo
        </Text>

        <Text style={styles.footer}>
          Edit this page to begin 🚀
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e293b", // dark blue background
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#334155",
    padding: 25,
    borderRadius: 16,
    width: "100%",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#f1f5f9",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: "#cbd5f5",
    textAlign: "center",
    marginBottom: 15,
  },
  footer: {
    fontSize: 13,
    color: "#94a3b8",
  },
});