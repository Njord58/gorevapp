import { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, useWindowDimensions, Platform } from "react-native";
import { useRouter } from "expo-router";
import GorevSatiri from "../../components/GorevSatiri";
import { useApp } from "../../context/AppContext";
import { bugun, tarihYaz, detayAc } from "../../utils/yardimci";

const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const GUNLER = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]; // hafta Pazartesi ile başlar

export default function Takvim() {
  const router = useRouter();
  const { gorevler, ekle, durumDegistir, sil, renk } = useApp();
  const { width } = useWindowDimensions();
  const genis = width >= 900; // bilgisayar: yan yana, telefon: alttan açılan panel

  // Gösterilen ayın 1. günü ve seçili gün
  const [ay, setAy] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [secili, setSecili] = useState(bugun());
  const [yeniBaslik, setYeniBaslik] = useState("");
  const [panelAcik, setPanelAcik] = useState(false); // sadece telefon düzeninde kullanılır

  // Bilgisayar klavyesi: Esc ile açık paneli kapat
  useEffect(() => {
    if (Platform.OS !== "web" || !panelAcik) return;
    const tus = (e) => { if (e.key === "Escape") setPanelAcik(false); };
    document.addEventListener("keydown", tus);
    return () => document.removeEventListener("keydown", tus);
  }, [panelAcik]);

  const yil = ay.getFullYear();
  const ayNo = ay.getMonth();
  const gunSayisi = new Date(yil, ayNo + 1, 0).getDate();
  // getDay(): Pazar=0. Pazartesi başlangıçlı tabloya çevirmek için (gün + 6) % 7.
  const bosluk = (new Date(yil, ayNo, 1).getDay() + 6) % 7;

  // Tablo hücreleri: başta boşluklar, sonra 1..gunSayisi, sonda satırı tamamlayan boşluklar
  const hucreler = [...Array(bosluk).fill(null), ...Array.from({ length: gunSayisi }, (_, i) => i + 1)];
  while (hucreler.length % 7 !== 0) hucreler.push(null);
  const satirlar = [];
  for (let i = 0; i < hucreler.length; i += 7) satirlar.push(hucreler.slice(i, i + 7));

  const gunTarihi = (g) => tarihYaz(new Date(yil, ayNo, g));
  const secilenGorevler = gorevler.filter((g) => g.tarih === secili);
  const bugunStr = bugun();

  const ayDegistir = (fark) => setAy(new Date(yil, ayNo + fark, 1));
  const bugunuGoster = () => {
    const d = new Date();
    setAy(new Date(d.getFullYear(), d.getMonth(), 1));
    setSecili(bugun());
  };

  const seciliYazi = () => {
    const [y, m, g] = secili.split("-").map(Number);
    return `${g} ${AYLAR[m - 1]} ${y}`;
  };

  const ekleVeTemizle = () => {
    ekle(yeniBaslik, secili); // görev seçili güne eklenir
    setYeniBaslik("");
  };

  const gunPaneli = (
    <>
      <Text style={[styles.secimBaslik, { color: renk.yazi }]}>{seciliYazi()}</Text>

      <View style={styles.ekleSatiri}>
        <TextInput
          style={[styles.input, { backgroundColor: renk.kart, borderColor: renk.kenar, color: renk.yazi }]}
          placeholder="Bu güne görev ekle..."
          placeholderTextColor={renk.soluk}
          value={yeniBaslik}
          onChangeText={setYeniBaslik}
          onSubmitEditing={ekleVeTemizle}
        />
        <Pressable style={[styles.ekleButon, { backgroundColor: renk.vurgu }]} onPress={ekleVeTemizle}>
          <Text style={styles.ekleYazi}>Ekle</Text>
        </Pressable>
      </View>

      {secilenGorevler.length === 0 ? (
        <Text style={[styles.bos, { color: renk.soluk }]}>Bu gün için görev yok.</Text>
      ) : (
        <View style={styles.liste}>
          {secilenGorevler.map((g, i) => (
            <View key={g.id}>
              {i > 0 && <View style={{ height: 1, backgroundColor: renk.cizgi }} />}
              <GorevSatiri gorev={g} onToggle={durumDegistir} onSil={sil} onAc={(x) => detayAc(router, x)} />
            </View>
          ))}
        </View>
      )}
    </>
  );

  const takvimKarti = (
      <View style={[styles.kart, { backgroundColor: renk.kart }, genis && styles.kartGenis]}>
        <View style={styles.baslikSatiri}>
          <Pressable onPress={() => ayDegistir(-1)} hitSlop={10} accessibilityLabel="Önceki ay">
            <Text style={[styles.ok, { color: renk.vurgu2 }]}>‹</Text>
          </Pressable>
          <Text style={[styles.ayYazi, { color: renk.yazi }]}>{AYLAR[ayNo]} {yil}</Text>
          <Pressable onPress={() => ayDegistir(1)} hitSlop={10} accessibilityLabel="Sonraki ay">
            <Text style={[styles.ok, { color: renk.vurgu2 }]}>›</Text>
          </Pressable>
        </View>

        <View style={styles.hafta}>
          {GUNLER.map((g) => (
            <Text key={g} style={[styles.gunAdi, { color: renk.soluk }]}>{g}</Text>
          ))}
        </View>

        {satirlar.map((satir, si) => (
          <View key={si} style={styles.hafta}>
            {satir.map((g, gi) => {
              if (g === null) return <View key={gi} style={genis ? styles.hucreGenis : styles.hucre} />;
              const tarih = gunTarihi(g);
              const buGunGorevleri = gorevler.filter((x) => x.tarih === tarih);
              const hepsiBitti = buGunGorevleri.length > 0 && buGunGorevleri.every((x) => x.tamamlandi);
              const seciliMi = tarih === secili;
              return (
                <Pressable key={gi} style={genis ? styles.hucreGenis : styles.hucre} onPress={() => { setSecili(tarih); setPanelAcik(true); }}>
                  <View
                    style={[
                      styles.gun,
                      tarih === bugunStr && { borderWidth: 2, borderColor: renk.vurgu2 },
                      seciliMi && { backgroundColor: renk.vurgu },
                    ]}
                  >
                    <Text style={{ color: seciliMi ? "white" : renk.yazi, fontSize: 15 }}>{g}</Text>
                    {buGunGorevleri.length > 0 && (
                      <View
                        style={[
                          styles.nokta,
                          { backgroundColor: seciliMi ? "white" : hepsiBitti ? renk.basari : renk.uyari },
                        ]}
                      />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}

        <Pressable onPress={bugunuGoster} style={styles.bugunButon}>
          <Text style={{ color: renk.vurgu2, fontWeight: "600" }}>Bugüne git</Text>
        </Pressable>
      </View>
  );

  if (genis) {
    return (
      <ScrollView style={{ backgroundColor: renk.zemin }} contentContainerStyle={[styles.ekran, styles.yanYana]}>
        {takvimKarti}
        <View style={styles.sagPanel}>{gunPaneli}</View>
      </ScrollView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: renk.zemin }}>
      <ScrollView contentContainerStyle={styles.ekran}>{takvimKarti}</ScrollView>
      {panelAcik && (
        <View style={StyleSheet.absoluteFill}>
          {/* Panelin dışına basınca kapanır */}
          <Pressable
            style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,0.35)" }]}
            onPress={() => setPanelAcik(false)}
            accessibilityLabel="Paneli kapat"
          />
          <View style={[styles.alt, { backgroundColor: renk.zemin }]}>
            <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 4 }} keyboardShouldPersistTaps="handled">
              {gunPaneli}
            </ScrollView>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { padding: 16, paddingBottom: 32 },
  kart: { borderRadius: 16, padding: 12 },
  kartGenis: { flex: 1, maxWidth: 1100, padding: 20 },
  yanYana: { flexDirection: "row", gap: 24, alignItems: "flex-start", justifyContent: "center" },
  sagPanel: { width: 340, flexShrink: 0 },
  alt: { position: "absolute", left: 0, right: 0, bottom: 0, maxHeight: "60%", borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: "hidden", shadowColor: "#000", shadowOpacity: 0.25, shadowRadius: 12, elevation: 12 },
  baslikSatiri: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8, paddingHorizontal: 8 },
  ok: { fontSize: 32, paddingHorizontal: 8 },
  ayYazi: { fontSize: 20, fontWeight: "bold" },
  hafta: { flexDirection: "row" },
  gunAdi: { width: "14.2857%", textAlign: "center", fontSize: 13, fontWeight: "600", paddingVertical: 6 },
  hucre: { width: "14.2857%", aspectRatio: 1, padding: 2 },
  hucreGenis: { width: "14.2857%", height: 88, padding: 3 }, // geniş ekranda hücreler kare değil, sabit yükseklikte
  gun: { flex: 1, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  nokta: { width: 6, height: 6, borderRadius: 3, marginTop: 3 },
  bugunButon: { alignSelf: "center", paddingVertical: 8, marginTop: 4 },
  secimBaslik: { fontSize: 18, fontWeight: "bold", marginTop: 12, marginBottom: 10 },
  ekleSatiri: { flexDirection: "row", gap: 8, marginBottom: 12 },
  input: { flex: 1, minWidth: 0, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, fontSize: 16, height: 50 },
  ekleButon: { borderRadius: 12, paddingHorizontal: 20, justifyContent: "center" },
  ekleYazi: { color: "white", fontWeight: "bold", fontSize: 16 },
  liste: { borderRadius: 12, overflow: "hidden" },
  bos: { textAlign: "center", marginTop: 12, fontSize: 15 },
});
