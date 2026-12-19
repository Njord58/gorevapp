import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../../context/AppContext";
import Logo from "../../components/Logo";

// SEKME DÜZENİ: (tabs) klasöründeki her dosya bir sekme olur.
export default function TabsLayout() {
  const { renk } = useApp();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: renk.vurgu2,
        tabBarInactiveTintColor: renk.soluk,
        tabBarStyle: { backgroundColor: renk.kart, borderTopColor: renk.cizgi },
        headerStyle: { backgroundColor: renk.kart },
        headerTintColor: renk.yazi,
        headerLeft: () => <Logo />,
        sceneStyle: { backgroundColor: renk.zemin },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Takvim",
          tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="gorevler"
        options={{
          title: "Görevler",
          tabBarIcon: ({ color, size }) => <Ionicons name="checkbox-outline" color={color} size={size} />,
        }}
      />
      {/* Eski /takvim adresi sekme olarak görünmez, sadece ana sayfaya yönlendirir */}
      <Tabs.Screen name="takvim" options={{ href: null }} />
      <Tabs.Screen
        name="ayarlar"
        options={{
          title: "Ayarlar",
          tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="hakkinda"
        options={{
          title: "Hakkında",
          tabBarIcon: ({ color, size }) => <Ionicons name="information-circle-outline" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
