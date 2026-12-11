import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  StatusBar,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#556B2F" />

        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require("./assets/profile.png")}
            style={styles.avatar}
          />
          <Text style={styles.name}>Erich Chlouie De Torres</Text>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>

        {/* Scrollable Body */}
        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
        >
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.bioText}>
            Hi! I am a third-year BS Information Technology student who enjoys
            building mobile and web applications, designing clean user interfaces,
            and learning new development tools. I also like to build mini projects that uses
            micorcrontrollers and can be used in real world application.
          </Text>

          <Text style={styles.sectionTitle}>Hobbies</Text>
          <View style={styles.hobbiesList}>
            <Text style={styles.hobbyItem}>• Coding & UI/UX Design</Text>
            <Text style={styles.hobbyItem}>• Reading comics</Text>
            <Text style={styles.hobbyItem}>• Badminton & Volleyball</Text>
            <Text style={styles.hobbyItem}>• Music - the ridleys</Text>
            <Text style={styles.hobbyItem}>• Electronics & Prototyping</Text>
          </View>

          <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
          <View style={styles.onlineSection}>
            <Image
              source={{ uri: "https://picsum.photos/200" }}
              style={styles.onlineImage}
            />
            <Text style={styles.caption}>(Image loaded from a URL)</Text>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Erich Chlouie De Torres</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
  },
  header: {
    backgroundColor: "#556B2F",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "#ffffff",
    backgroundColor: "#6B8E23",
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ffffff",
  },
  course: {
    fontSize: 14,
    color: "#e6eed6",
    marginTop: 4,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginTop: 10,
    marginBottom: 6,
  },
  bioText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#4b5563",
    marginBottom: 12,
  },
  hobbiesList: {
    marginBottom: 14,
  },
  hobbyItem: {
    fontSize: 15,
    color: "#374151",
    marginVertical: 3,
  },
  onlineSection: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    marginBottom: 24,
  },
  onlineImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginRight: 14,
    backgroundColor: "#e5e7eb",
  },
  caption: {
    fontSize: 13,
    color: "#6b7280",
    flexShrink: 1,
  },
  footer: {
    backgroundColor: "#556B2F",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    color: "#ffffff",
    fontSize: 13,
  },
});