import { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import GorevSatiri from "../../components/GorevSatiri";
import { useApp } from "../../context/AppContext";
import { bugun, detayAc } from "../../utils/yardimci";

export default function GorevlerEkrani() {
  const router = useRouter(); // programatik yönlendirme için
  const { gorevler, ekle, durumDegistir, sil, renk, hatirlatici } = useApp();
  const [yeniBaslik, setYeniBaslik] = useState("");

  const ekleVeTemizle = () => {
    ekle(yeniBaslik, null); // buradan eklenen görev bir güne bağlı değildir
    setYeniBaslik("");
  };

  const biten = gorevler.filter((g) => g.tamamlandi).length;
  // Hatırlatıcılar açıksa bugüne ait, bitmemiş görevleri üstte göster.
  const bugunBekleyen = gorevler.filter((g) => g.tarih === bugun() && !g.tamamlandi).length;

  return (
    <View style={[styles.ekran, { backgroundColor: renk.zemin }]}>
      {hatirlatici && bugunBekleyen > 0 && (
        <View style={[styles.hatirlatma, { backgroundColor: renk.vurgu }]}>
          <Text style={styles.hatirlatmaYazi}>🔔 Bugün için {bugunBekleyen} bekleyen görevin var.</Text>
        </View>
      )}
      <View style={styles.ekleSatiri}>
        <TextInput
          style={[styles.input, { backgroundColor: renk.kart, borderColor: renk.kenar, color: renk.yazi }]}
          placeholder="Yeni görev yaz..."
          placeholderTextColor={renk.soluk}
          value={yeniBaslik}
          onChangeText={setYeniBaslik}
          onSubmitEditing={ekleVeTemizle}
        />
        <Pressable style={[styles.ekleButon, { backgroundColor: renk.vurgu }]} onPress={ekleVeTemizle}>
          <Text style={styles.ekleYazi}>Ekle</Text>
        </Pressable>
      </View>
      <Text style={[styles.sayac, { color: renk.soluk }]}>
        {gorevler.length} görevden {biten}'i tamamlandı
      </Text>
      <FlatList
        data={gorevler}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GorevSatiri tarihGoster gorev={item} onToggle={durumDegistir} onSil={sil} onAc={(g) => detayAc(router, g)} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: renk.cizgi }} />}
        ListEmptyComponent={
          <View style={styles.bosKap}>
            <Text style={[styles.bos, { color: renk.yazi }]}>🎉 Hiç görev yok.</Text>
            <Text style={[styles.bosIpucu, { color: renk.soluk }]}>
              Yukarıdaki kutuya ilk görevini yaz ya da Takvim sekmesinden bir güne görev ekle.
            </Text>
          </View>
        }
        style={styles.liste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 16 },
  hatirlatma: { borderRadius: 12, padding: 12, marginBottom: 12 },
  hatirlatmaYazi: { color: "white", fontWeight: "600" },
  ekleSatiri: { flexDirection: "row", gap: 8, marginBottom: 8 },
  input: { flex: 1, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, fontSize: 16, height: 50 },
  ekleButon: { borderRadius: 12, paddingHorizontal: 20, justifyContent: "center" },
  ekleYazi: { color: "white", fontWeight: "bold", fontSize: 16 },
  sayac: { marginBottom: 12, fontSize: 14 },
  liste: { borderRadius: 12 },
  bosKap: { marginTop: 40, paddingHorizontal: 16 },
  bos: { textAlign: "center", fontSize: 18, fontWeight: "600" },
  bosIpucu: { textAlign: "center", fontSize: 15, marginTop: 8, lineHeight: 22 },
});
