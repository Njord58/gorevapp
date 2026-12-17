import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Hakkinda() {
  return (
    <View style={styles.ekran}>
      <Text style={styles.logo}>✅</Text>
      <Text style={styles.ad}>GörevApp</Text>
      <Text style={styles.surum}>Sürüm 2.0 · Web Tabanlı Programlama</Text>
      {/* Link: web'deki <a href> gibi çalışır */}
      <Link href="/gorev/1?baslik=Link%20ile%20açılan%20görev&tamamlandi=hayir&tarih=2026-11-24" style={styles.link}>
        Link ile örnek bir görev aç →
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#F4F7FB" },
  logo: { fontSize: 64 },
  ad: { fontSize: 28, fontWeight: "bold", color: "#1F4E79", marginTop: 8 },
  surum: { color: "#777", marginTop: 4 },
  link: { marginTop: 24, color: "#2E75B6", fontSize: 16, textDecorationLine: "underline" },
});
