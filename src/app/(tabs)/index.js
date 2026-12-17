import { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import GorevSatiri from "../../components/GorevSatiri";

const ORNEK_GOREVLER = [
  { id: "1", baslik: "React Native kurulumunu yap", tamamlandi: true, tarih: "2026-09-29" },
  { id: "2", baslik: "Flexbox alıştırmasını bitir", tamamlandi: false, tarih: "2026-10-20" },
  { id: "3", baslik: "Proje ekran taslaklarını çiz", tamamlandi: false, tarih: "2026-11-17" },
];

export default function GorevlerEkrani() {
  const router = useRouter(); // programatik yönlendirme için
  const [gorevler, setGorevler] = useState(ORNEK_GOREVLER);
  const [yeniBaslik, setYeniBaslik] = useState("");

  const ekle = () => {
    const baslik = yeniBaslik.trim();
    if (!baslik) return;
    const bugun = new Date().toISOString().slice(0, 10);
    setGorevler([{ id: Date.now().toString(), baslik, tamamlandi: false, tarih: bugun }, ...gorevler]);
    setYeniBaslik("");
  };
  const durumDegistir = (id) =>
    setGorevler(gorevler.map((g) => (g.id === id ? { ...g, tamamlandi: !g.tamamlandi } : g)));
  const sil = (id) => setGorevler(gorevler.filter((g) => g.id !== id));

  // DETAYA GİT: dinamik rota + parametreler
  // Dikkat: parametreler URL'e yazılır, bu yüzden hepsi METİN (string) olarak gider.
  const detayAc = (gorev) => {
    router.push({
      pathname: "/gorev/[id]",
      params: {
        id: gorev.id,
        baslik: gorev.baslik,
        tamamlandi: gorev.tamamlandi ? "evet" : "hayir",
        tarih: gorev.tarih,
      },
    });
  };

  return (
    <View style={styles.ekran}>
      <View style={styles.ekleSatiri}>
        <TextInput
          style={styles.input}
          placeholder="Yeni görev yaz..."
          placeholderTextColor="#9AA5B1"
          value={yeniBaslik}
          onChangeText={setYeniBaslik}
          onSubmitEditing={ekle}
        />
        <Pressable style={styles.ekleButon} onPress={ekle}>
          <Text style={styles.ekleYazi}>Ekle</Text>
        </Pressable>
      </View>
      <FlatList
        data={gorevler}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GorevSatiri gorev={item} onToggle={durumDegistir} onSil={sil} onAc={detayAc} />
        )}
        ItemSeparatorComponent={() => <View style={styles.ayirici} />}
        ListEmptyComponent={<Text style={styles.bos}>🎉 Hiç görev yok.</Text>}
        style={styles.liste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: "#F4F7FB", padding: 16 },
  ekleSatiri: { flexDirection: "row", gap: 8, marginBottom: 16 },
  input: { flex: 1, backgroundColor: "white", borderRadius: 12, borderWidth: 1, borderColor: "#C9D3E0", paddingHorizontal: 14, fontSize: 16, height: 50 },
  ekleButon: { backgroundColor: "#1F4E79", borderRadius: 12, paddingHorizontal: 20, justifyContent: "center" },
  ekleYazi: { color: "white", fontWeight: "bold", fontSize: 16 },
  liste: { borderRadius: 12 },
  ayirici: { height: 1, backgroundColor: "#EEF1F5" },
  bos: { textAlign: "center", marginTop: 40, fontSize: 16, color: "#888" },
});
