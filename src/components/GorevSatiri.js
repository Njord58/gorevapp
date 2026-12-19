import { View, Text, Pressable, StyleSheet } from "react-native";
import { useApp } from "../context/AppContext";
import { tarihOku } from "../utils/yardimci";

// Başlığa dokununca detay açılır (onAc), kutuya dokununca durum değişir.
export default function GorevSatiri({ gorev, onToggle, onSil, onAc, tarihGoster = false }) {
  const { renk } = useApp();
  return (
    <View style={[styles.satir, { backgroundColor: renk.kart }]}>
      <Pressable
        onPress={() => onToggle(gorev.id)}
        hitSlop={8}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: gorev.tamamlandi }}
        accessibilityLabel={`${gorev.baslik} tamamlandı`}
      >
        <View
          style={[
            styles.kutu,
            { borderColor: renk.vurgu2 },
            gorev.tamamlandi && { backgroundColor: renk.vurgu2 },
          ]}
        >
          {gorev.tamamlandi && <Text style={styles.tik}>✓</Text>}
        </View>
      </Pressable>
      <Pressable style={styles.orta} onPress={() => onAc(gorev)} accessibilityRole="button" accessibilityHint="Görev ayrıntısını açar">
        <View style={styles.metinKap}>
          <Text
            style={[
              styles.baslik,
              { color: renk.yazi },
              gorev.tamamlandi && styles.ustuCizili,
            ]}
          >
            {gorev.baslik}
          </Text>
          {tarihGoster && (
            <Text style={[styles.tarih, { color: renk.soluk }]} accessibilityLabel={gorev.tarih ? `Tarih ${tarihOku(gorev.tarih)}` : "Tarih yok"}>
              {tarihOku(gorev.tarih)}
            </Text>
          )}
        </View>
        <Text style={[styles.ok, { color: renk.soluk }]}>›</Text>
      </Pressable>
      <Pressable onPress={() => onSil(gorev.id)} hitSlop={10} accessibilityRole="button" accessibilityLabel={`${gorev.baslik} görevini sil`}>
        <Text style={styles.sil}>🗑️</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  satir: { flexDirection: "row", alignItems: "center", paddingVertical: 14, paddingHorizontal: 16 },
  kutu: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  tik: { color: "white", fontWeight: "bold" },
  orta: { flex: 1, flexDirection: "row", alignItems: "center", marginHorizontal: 12 },
  metinKap: { flex: 1 },
  baslik: { fontSize: 17 },
  tarih: { fontSize: 13, marginTop: 2 },
  ustuCizili: { textDecorationLine: "line-through", color: "#999" },
  ok: { fontSize: 24 },
  sil: { fontSize: 20 },
});
