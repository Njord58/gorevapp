import { View, Text, Pressable, StyleSheet } from "react-native";
import { useApp } from "../context/AppContext";

// Başlığa dokununca detay açılır (onAc), kutuya dokununca durum değişir.
export default function GorevSatiri({ gorev, onToggle, onSil, onAc }) {
  const { renk } = useApp();
  return (
    <View style={[styles.satir, { backgroundColor: renk.kart }]}>
      <Pressable onPress={() => onToggle(gorev.id)} hitSlop={8}>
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
      <Pressable style={styles.orta} onPress={() => onAc(gorev)}>
        <Text
          style={[
            styles.baslik,
            { color: renk.yazi },
            gorev.tamamlandi && styles.ustuCizili,
          ]}
        >
          {gorev.baslik}
        </Text>
        <Text style={[styles.ok, { color: renk.soluk }]}>›</Text>
      </Pressable>
      <Pressable onPress={() => onSil(gorev.id)} hitSlop={10}>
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
  baslik: { flex: 1, fontSize: 17 },
  ustuCizili: { textDecorationLine: "line-through", color: "#999" },
  ok: { fontSize: 24 },
  sil: { fontSize: 20 },
});
