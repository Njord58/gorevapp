import { Stack } from "expo-router";

// KÖK DÜZEN: Stack (yığın). Sekmeler grubu ve detay ekranı bu yığının içinde.
export default function RootLayout() {
  return (
    <Stack>
      {/* (tabs) grubu kendi başlığını gösterecek, Stack başlığını gizle */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* Detay ekranı sekmelerin ÜSTÜNE açılır, geri butonu otomatik gelir */}
      <Stack.Screen name="gorev/[id]" options={{ title: "Görev Detayı" }} />
    </Stack>
  );
}
