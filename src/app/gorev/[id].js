import { View, Text, Pressable, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";

// Dosya adı [id].js → "/gorev/1", "/gorev/42" gibi her adres bu ekranı açar.
export default function GorevDetay() {
  const { id, baslik, tamamlandi, tarih } = useLocalSearchParams();
  const router = useRouter();
  const bittiMi = tamamlandi === "evet"; // string → boolean

  return (
    <View style={styles.ekran}>
      {/* Başlığı ekranın içinden de değiştirebiliriz */}
      <Stack.Screen options={{ title: `Görev #${id}` }} />

      <View style={styles.kart}>
        <Text style={styles.etiket}>GÖREV</Text>
        <Text style={styles.baslik}>{baslik}</Text>

        <Text style={styles.etiket}>DURUM</Text>
        <Text style={[styles.durum, { color: bittiMi ? "#2E7D32" : "#E67E22" }]}>
          {bittiMi ? "✅ Tamamlandı" : "⏳ Devam ediyor"}
        </Text>

        <Text style={styles.etiket}>EKLENME TARİHİ</Text>
        <Text style={styles.deger}>{tarih}</Text>
      </View>

      <Text style={styles.not}>
        Not: Bu ekranda yaptığın bir değişiklik listeye yansımaz. Neden? (İpucu: 11. hafta)
      </Text>

      <Pressable style={styles.buton} onPress={() => router.back()}>
        <Text style={styles.butonYazi}>← Listeye dön</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 20, backgroundColor: "#F4F7FB" },
  kart: { backgroundColor: "white", borderRadius: 16, padding: 20 },
  etiket: { fontSize: 12, color: "#888", fontWeight: "bold", marginTop: 14, letterSpacing: 1 },
  baslik: { fontSize: 22, fontWeight: "bold", color: "#1F4E79", marginTop: 4 },
  durum: { fontSize: 17, marginTop: 4, fontWeight: "600" },
  deger: { fontSize: 17, marginTop: 4 },
  not: { marginTop: 20, color: "#777", fontStyle: "italic" },
  buton: { marginTop: 24, backgroundColor: "#1F4E79", padding: 16, borderRadius: 12, alignItems: "center" },
  butonYazi: { color: "white", fontSize: 16, fontWeight: "bold" },
});
