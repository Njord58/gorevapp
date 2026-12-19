import { Stack } from "expo-router";
import { AppProvider, useApp } from "../context/AppContext";

// Yığın (Stack), temayı AppProvider'ın içinden okuyabilsin diye ayrı bir bileşen.
function Yigin() {
  const { renk } = useApp();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: renk.kart },
        headerTintColor: renk.yazi,
        contentStyle: { backgroundColor: renk.zemin },
      }}
    >
      {/* (tabs) grubu kendi başlığını gösterecek, Stack başlığını gizle */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* Detay ekranı sekmelerin ÜSTÜNE açılır, geri butonu otomatik gelir */}
      <Stack.Screen name="gorev/[id]" options={{ title: "Görev Detayı" }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <Yigin />
    </AppProvider>
  );
}
