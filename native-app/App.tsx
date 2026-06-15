import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const workflow = [
  "Share a QR profile at events",
  "Tap NFC-ready cards to exchange details",
  "Save follow-up notes and contact context",
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.screen}>
        <Text style={styles.eyebrow}>Android-ready Expo source</Text>
        <Text style={styles.title}>NameCard Mobile</Text>
        <Text style={styles.copy}>
          A mobile identity and networking app concept for QR sharing, NFC
          exchange, event mode, and practical follow-up notes.
        </Text>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>HH</Text>
          </View>
          <Text style={styles.name}>Hunter Ho</Text>
          <Text style={styles.role}>Fullstack Developer | AI Automation Teacher</Text>
        </View>

        <View style={styles.qrCard}>
          <Text style={styles.qrTitle}>QR Share</Text>
          <View style={styles.qrPreview} />
        </View>

        <View style={styles.workflow}>
          {workflow.map((step, index) => (
            <View key={step} style={styles.step}>
              <Text style={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</Text>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#070a12",
  },
  screen: {
    padding: 24,
    gap: 18,
  },
  eyebrow: {
    color: "#22d3ee",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  title: {
    color: "#f6f8ff",
    fontSize: 42,
    fontWeight: "900",
  },
  copy: {
    color: "#aab8cf",
    fontSize: 17,
    lineHeight: 26,
  },
  profileCard: {
    alignItems: "center",
    gap: 10,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#0d1930",
  },
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: "#1d4ed8",
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "900",
  },
  name: {
    color: "#f6f8ff",
    fontSize: 24,
    fontWeight: "900",
  },
  role: {
    color: "#aab8cf",
    textAlign: "center",
  },
  qrCard: {
    gap: 16,
    padding: 22,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  qrTitle: {
    color: "#e9c46a",
    fontSize: 18,
    fontWeight: "800",
  },
  qrPreview: {
    height: 188,
    borderRadius: 22,
    backgroundColor: "#f8fafc",
    borderColor: "#111827",
    borderWidth: 16,
  },
  workflow: {
    gap: 12,
  },
  step: {
    flexDirection: "row",
    gap: 14,
    padding: 18,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.07)",
  },
  stepNumber: {
    color: "#22d3ee",
    fontWeight: "900",
  },
  stepText: {
    color: "#f6f8ff",
    flex: 1,
  },
});
