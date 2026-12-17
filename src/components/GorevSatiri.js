import { View, Text, Pressable, StyleSheet } from "react-native";

// v2: Başlığa dokununca detay açılır (onAc), kutuya dokununca durum değişir.
export default function GorevSatiri({ gorev, onToggle, onSil, onAc }) {
  return (
    <View style={styles.satir}>
      <Pressable onPress={() => onToggle(gorev.id)} hitSlop={8}>
        <View style={[styles.kutu, gorev.tamamlandi && styles.kutuDolu]}>
          {gorev.tamamlandi && <Text style={styles.tik}>✓</Text>}
        </View>
      </Pressable>
      <Pressable style={styles.orta} onPress={() => onAc(gorev)}>
        <Text style={[styles.baslik, gorev.tamamlandi && styles.ustuCizili]}>{gorev.baslik}</Text>
        <Text style={styles.ok}>›</Text>
      </Pressable>
      <Pressable onPress={() => onSil(gorev.id)} hitSlop={10}>
        <Text style={styles.sil}>🗑️</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  satir: { flexDirection: "row", alignItems: "center", backgroundColor: "white", paddingVertical: 14, paddingHorizontal: 16 },
  kutu: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: "#2E75B6", alignItems: "center", justifyContent: "center" },
  kutuDolu: { backgroundColor: "#2E75B6" },
  tik: { color: "white", fontWeight: "bold" },
  orta: { flex: 1, flexDirection: "row", alignItems: "center", marginHorizontal: 12 },
  baslik: { flex: 1, fontSize: 17, color: "#222" },
  ustuCizili: { textDecorationLine: "line-through", color: "#999" },
  ok: { fontSize: 24, color: "#BBB" },
  sil: { fontSize: 20 },
});
