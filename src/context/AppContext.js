import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { bugun } from "../utils/yardimci";

// ORTAK VERİ: görevler ve ayarlar tek yerde durur, tüm ekranlar buradan okur.
// Böylece Görevler, Takvim ve Detay ekranı aynı veriyi görür.

// İlk açılışta liste boş başlar. Eski sürümlerde kalmış örnek kayıtlar (id 1-3) yüklenirken ayıklanır.
const ESKI_ORNEK_IDLER = ["1", "2", "3"];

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
  const [gorevler, setGorevler] = useState([]);
  const [koyuMod, setKoyuMod] = useState(false);
  const [hatirlatici, setHatirlatici] = useState(true);
  const [yuklendi, setYuklendi] = useState(false);
  const [silinen, setSilinen] = useState(null); // son silinen görev: geri alma için

  // 1) Uygulama açılınca kayıtlı veriyi oku.
  useEffect(() => {
    (async () => {
      try {
        const kayit = await AsyncStorage.getItem(KAYIT_ANAHTARI);
        if (kayit) {
          const v = JSON.parse(kayit);
          if (Array.isArray(v.gorevler)) setGorevler(v.gorevler.filter((g) => !ESKI_ORNEK_IDLER.includes(g.id)));
          if (typeof v.koyuMod === "boolean") setKoyuMod(v.koyuMod);
          if (typeof v.hatirlatici === "boolean") setHatirlatici(v.hatirlatici);
        }
      } catch (e) {
        // okunamazsa boş listeyle devam ederiz
      }
      setYuklendi(true);
    })();
  }, []);

  // 2) Veri değişince kaydet. (Okuma bitmeden kaydetmeyiz, yoksa kayıt boş listeyle ezilir.)
  useEffect(() => {
    if (!yuklendi) return;
    AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify({ gorevler, koyuMod, hatirlatici })).catch(() => {});
  }, [gorevler, koyuMod, hatirlatici, yuklendi]);

  const ekle = (baslik, tarih = null) => {
    const temiz = baslik.trim();
    if (!temiz) return;
    setGorevler((onceki) => [{ id: Date.now().toString(), baslik: temiz, tamamlandi: false, tarih }, ...onceki]);
  };
  const durumDegistir = (id) =>
    setGorevler((onceki) => onceki.map((g) => (g.id === id ? { ...g, tamamlandi: !g.tamamlandi } : g)));
  // Silinen görev hemen yok olmaz: 5 saniye boyunca "Geri al" ile döndürülebilir.
  const sil = (id) => {
    const sira = gorevler.findIndex((g) => g.id === id);
    if (sira < 0) return;
    setSilinen({ gorev: gorevler[sira], sira });
    setGorevler((onceki) => onceki.filter((g) => g.id !== id));
  };
  const geriAl = () => {
    if (!silinen) return;
    setGorevler((onceki) => {
      const kopya = [...onceki];
      kopya.splice(Math.min(silinen.sira, kopya.length), 0, silinen.gorev);
      return kopya;
    });
    setSilinen(null);
  };
  useEffect(() => {
    if (!silinen) return;
    const zamanlayici = setTimeout(() => setSilinen(null), 5000);
    return () => clearTimeout(zamanlayici);
  }, [silinen]);

  if (!yuklendi) return null; // kayıt okunana kadar boş bekle (tema yanıp sönmesin)

  const deger = {
    gorevler, ekle, durumDegistir, sil, silinen, geriAl,
    koyuMod, setKoyuMod, hatirlatici, setHatirlatici,
    renk: koyuMod ? KOYU : ACIK,
  };
  return <AppContext.Provider value={deger}>{children}</AppContext.Provider>;
}
