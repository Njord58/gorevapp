import { View, Text, Switch, StyleSheet } from "react-native";

// Şimdilik görsel bir ekran. 11. haftada koyu mod gerçekten çalışacak.
export default function Ayarlar() {
  return (
    <View style={styles.ekran}>
      <View style={styles.satir}>
        <Text style={styles.yazi}>🌙 Koyu mod</Text>
        <Switch value={false} disabled />
      </View>
      <View style={styles.satir}>
        <Text style={styles.yazi}>🔔 Hatırlatıcılar</Text>
        <Switch value={true} disabled />
      </View>
      <Text style={styles.not}>Bu ayarlar 11. haftada çalışır hale gelecek.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 16, backgroundColor: "#F4F7FB" },
  satir: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "white", padding: 16, borderRadius: 12, marginBottom: 8 },
  yazi: { fontSize: 17 },
  not: { marginTop: 12, color: "#888" },
});
