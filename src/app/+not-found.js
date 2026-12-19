import { View, Text, Pressable, StyleSheet } from "react-native";
import { Stack, useRouter } from "expo-router";
import { useApp } from "../context/AppContext";

export default function Bulunamadi() {
  const router = useRouter();
  const { renk } = useApp();
  return (
    <View style={[styles.ekran, { backgroundColor: renk.zemin }]}>
      <Stack.Screen options={{ title: "Sayfa bulunamadı" }} />
      <Text style={{ fontSize: 48 }}>🧭</Text>
      <Text style={[styles.baslik, { color: renk.yazi }]}>Sayfa bulunamadı</Text>
      <Text style={[styles.metin, { color: renk.soluk }]}>Aradığın adres yok ya da değişmiş olabilir.</Text>
      <Pressable style={[styles.buton, { backgroundColor: renk.vurgu }]} onPress={() => router.replace("/")}>
        <Text style={styles.butonYazi}>Ana sayfaya dön</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 8 },
  baslik: { fontSize: 22, fontWeight: "bold" },
  metin: { fontSize: 16, textAlign: "center" },
  buton: { marginTop: 16, paddingVertical: 14, paddingHorizontal: 24, borderRadius: 12 },
  butonYazi: { color: "white", fontSize: 16, fontWeight: "bold" },
});
