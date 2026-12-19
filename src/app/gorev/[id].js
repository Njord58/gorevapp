import { View, Text, Pressable, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { useApp } from "../../context/AppContext";
import { tarihOku } from "../../utils/yardimci";

// Dosya adı [id].js → "/gorev/1", "/gorev/42" gibi her adres bu ekranı açar.
export default function GorevDetay() {
  const { id, baslik, tamamlandi, tarih } = useLocalSearchParams();
  const router = useRouter();
  const { gorevler, durumDegistir, renk } = useApp();

  // Görev ortak veride varsa canlı halini göster (değişiklikler listeye yansır).
  // Yoksa (örneğin silinmişse ya da link ile gelindiyse) adres parametrelerini kullan.
  const canli = gorevler.find((g) => g.id === id);
  const baslikMetni = canli ? canli.baslik : baslik;
  const tarihMetni = canli ? canli.tarih : tarih;
  const bittiMi = canli ? canli.tamamlandi : tamamlandi === "evet";

  return (
    <View style={[styles.ekran, { backgroundColor: renk.zemin }]}>
      {/* Başlığı ekranın içinden de değiştirebiliriz */}
      <Stack.Screen options={{ title: `Görev #${id}` }} />

      <View style={[styles.kart, { backgroundColor: renk.kart }]}>
        <Text style={[styles.etiket, { color: renk.soluk }]}>GÖREV</Text>
        <Text style={[styles.baslik, { color: renk.vurgu2 }]}>{baslikMetni}</Text>

        <Text style={[styles.etiket, { color: renk.soluk }]}>DURUM</Text>
        <Text style={[styles.durum, { color: bittiMi ? renk.basari : renk.uyari }]}>
          {bittiMi ? "✅ Tamamlandı" : "⏳ Devam ediyor"}
        </Text>

        <Text style={[styles.etiket, { color: renk.soluk }]}>TARİH</Text>
        <Text style={[styles.deger, { color: renk.yazi }]}>{tarihOku(tarihMetni)}</Text>
      </View>

      {canli ? (
        <Pressable style={[styles.buton, { backgroundColor: renk.vurgu2 }]} onPress={() => durumDegistir(id)}>
          <Text style={styles.butonYazi}>{bittiMi ? "Tekrar aç" : "Tamamlandı olarak işaretle"}</Text>
        </Pressable>
      ) : (
        <Text style={[styles.not, { color: renk.soluk }]}>Bu görev listede bulunamadı, bilgiler adresten okundu.</Text>
      )}

      <Pressable style={[styles.buton, { backgroundColor: renk.vurgu }]} onPress={() => router.back()}>
        <Text style={styles.butonYazi}>← Geri dön</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 20 },
  kart: { borderRadius: 16, padding: 20 },
  etiket: { fontSize: 12, fontWeight: "bold", marginTop: 14, letterSpacing: 1 },
  baslik: { fontSize: 22, fontWeight: "bold", marginTop: 4 },
  durum: { fontSize: 17, marginTop: 4, fontWeight: "600" },
  deger: { fontSize: 17, marginTop: 4 },
  not: { marginTop: 20, fontStyle: "italic" },
  buton: { marginTop: 16, padding: 16, borderRadius: 12, alignItems: "center" },
  butonYazi: { color: "white", fontSize: 16, fontWeight: "bold" },
});
