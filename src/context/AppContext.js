import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { bugun } from "../utils/yardimci";

// ORTAK VERİ: görevler ve ayarlar tek yerde durur, tüm ekranlar buradan okur.
// Böylece Görevler, Takvim ve Detay ekranı aynı veriyi görür.

const ORNEK_GOREVLER = [
  { id: "1", baslik: "React Native kurulumunu yap", tamamlandi: true, tarih: "2026-09-29" },
  { id: "2", baslik: "Flexbox alıştırmasını bitir", tamamlandi: false, tarih: "2026-10-20" },
  { id: "3", baslik: "Proje ekran taslaklarını çiz", tamamlandi: false, tarih: "2026-11-17" },
];

// İki renk paleti: açık ve koyu tema.
const ACIK = {
  zemin: "#F4F7FB", kart: "#FFFFFF", yazi: "#222222", soluk: "#888888",
  cizgi: "#EEF1F5", kenar: "#C9D3E0", vurgu: "#1F4E79", vurgu2: "#2E75B6", basari: "#2E7D32", uyari: "#E67E22",
};
const KOYU = {
  zemin: "#12161C", kart: "#1E252E", yazi: "#EDEFF2", soluk: "#9AA5B1",
  cizgi: "#2A323D", kenar: "#3A4552", vurgu: "#2E75B6", vurgu2: "#5B9BD5", basari: "#66BB6A", uyari: "#FFA94D",
};

const KAYIT_ANAHTARI = "gorevapp-veri";
const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [gorevler, setGorevler] = useState(ORNEK_GOREVLER);
  const [koyuMod, setKoyuMod] = useState(false);
  const [hatirlatici, setHatirlatici] = useState(true);
  const [yuklendi, setYuklendi] = useState(false);

  // 1) Uygulama açılınca kayıtlı veriyi oku.
  useEffect(() => {
    (async () => {
      try {
        const kayit = await AsyncStorage.getItem(KAYIT_ANAHTARI);
        if (kayit) {
          const v = JSON.parse(kayit);
          if (Array.isArray(v.gorevler)) setGorevler(v.gorevler);
          if (typeof v.koyuMod === "boolean") setKoyuMod(v.koyuMod);
          if (typeof v.hatirlatici === "boolean") setHatirlatici(v.hatirlatici);
        }
      } catch (e) {
        // okunamazsa örnek verilerle devam ederiz
      }
      setYuklendi(true);
    })();
  }, []);

  // 2) Veri değişince kaydet. (Okuma bitmeden kaydetmeyiz, yoksa kayıt örnek verinin altında ezilir.)
  useEffect(() => {
    if (!yuklendi) return;
    AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify({ gorevler, koyuMod, hatirlatici })).catch(() => {});
  }, [gorevler, koyuMod, hatirlatici, yuklendi]);

  const ekle = (baslik, tarih = bugun()) => {
    const temiz = baslik.trim();
    if (!temiz) return;
    setGorevler((onceki) => [{ id: Date.now().toString(), baslik: temiz, tamamlandi: false, tarih }, ...onceki]);
  };
  const durumDegistir = (id) =>
    setGorevler((onceki) => onceki.map((g) => (g.id === id ? { ...g, tamamlandi: !g.tamamlandi } : g)));
  const sil = (id) => setGorevler((onceki) => onceki.filter((g) => g.id !== id));

  if (!yuklendi) return null; // kayıt okunana kadar boş bekle (tema yanıp sönmesin)

  const deger = {
    gorevler, ekle, durumDegistir, sil,
    koyuMod, setKoyuMod, hatirlatici, setHatirlatici,
    renk: koyuMod ? KOYU : ACIK,
  };
  return <AppContext.Provider value={deger}>{children}</AppContext.Provider>;
}
