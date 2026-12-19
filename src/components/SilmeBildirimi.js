import { View, Text, Pressable, StyleSheet } from "react-native";
import { useApp } from "../context/AppContext";

// Görev silinince altta kısa süre görünen "Geri al" şeridi.
export default function SilmeBildirimi() {
  const { silinen, geriAl, renk } = useApp();
  if (!silinen) return null;
  return (
    <View pointerEvents="box-none" style={styles.kap}>
      <View style={[styles.kutu, { backgroundColor: renk.yazi }]} accessibilityLiveRegion="polite">
        <Text style={{ color: renk.zemin, flex: 1 }} numberOfLines={1}>
          "{silinen.gorev.baslik}" silindi
        </Text>
        <Pressable onPress={geriAl} accessibilityRole="button" accessibilityLabel="Silmeyi geri al" hitSlop={10}>
          <Text style={{ color: renk.zemin, fontWeight: "bold", textDecorationLine: "underline" }}>Geri al</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { position: "absolute", left: 16, right: 16, bottom: 80, alignItems: "center", zIndex: 50 },
  kutu: { flexDirection: "row", alignItems: "center", gap: 16, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, width: "100%", maxWidth: 480 },
});
