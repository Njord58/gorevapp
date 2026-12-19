import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { useApp } from "../../context/AppContext";

export default function Hakkinda() {
  const { renk } = useApp();
  return (
    <View style={[styles.ekran, { backgroundColor: renk.zemin }]}>
      <Text style={styles.logo}>✅</Text>
      <Text style={[styles.ad, { color: renk.vurgu2 }]}>GörevApp</Text>
      <Text style={[styles.surum, { color: renk.soluk }]}>Sürüm 3.0 · Web Tabanlı Programlama</Text>
      {/* Link: web'deki <a href> gibi çalışır */}
      <Link href="/gorev/1?baslik=Link%20ile%20açılan%20görev&tamamlandi=hayir&tarih=2026-11-24" style={[styles.link, { color: renk.vurgu2 }]}>
        Link ile örnek bir görev aç →
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, alignItems: "center", justifyContent: "center" },
  logo: { fontSize: 64 },
  ad: { fontSize: 28, fontWeight: "bold", marginTop: 8 },
  surum: { marginTop: 4 },
  link: { marginTop: 24, fontSize: 16, textDecorationLine: "underline" },
});
