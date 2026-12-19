import { View, Text, Switch, StyleSheet } from "react-native";
import { useApp } from "../../context/AppContext";

// Ayarlar artık gerçekten çalışıyor: anahtarlar ortak veriyi değiştirir ve kaydedilir.
export default function Ayarlar() {
  const { koyuMod, setKoyuMod, hatirlatici, setHatirlatici, renk } = useApp();

  return (
    <View style={[styles.ekran, { backgroundColor: renk.zemin }]}>
      <View style={[styles.satir, { backgroundColor: renk.kart }]}>
        <View style={styles.metin}>
          <Text style={[styles.yazi, { color: renk.yazi }]}>🌙 Koyu mod</Text>
          <Text style={[styles.aciklama, { color: renk.soluk }]}>Tüm ekranların rengini değiştirir.</Text>
        </View>
        <Switch
          value={koyuMod}
          onValueChange={setKoyuMod}
          trackColor={{ false: renk.kenar, true: renk.vurgu }}
          accessibilityLabel="Koyu mod"
        />
      </View>
      <View style={[styles.satir, { backgroundColor: renk.kart }]}>
        <View style={styles.metin}>
          <Text style={[styles.yazi, { color: renk.yazi }]}>🔔 Hatırlatıcılar</Text>
          <Text style={[styles.aciklama, { color: renk.soluk }]}>Görevler sayfasında bugünün bekleyen görevlerini gösterir.</Text>
        </View>
        <Switch
          value={hatirlatici}
          onValueChange={setHatirlatici}
          trackColor={{ false: renk.kenar, true: renk.vurgu }}
          accessibilityLabel="Hatırlatıcılar"
        />
      </View>
      <Text style={[styles.not, { color: renk.soluk }]}>Ayarların ve görevlerin bu cihazda saklanır.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 16 },
  satir: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, borderRadius: 12, marginBottom: 8, gap: 12 },
  metin: { flex: 1 },
  yazi: { fontSize: 17 },
  aciklama: { fontSize: 13, marginTop: 2 },
  not: { marginTop: 12 },
});
