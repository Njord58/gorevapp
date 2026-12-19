import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../../context/AppContext";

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
        sceneStyle: { backgroundColor: renk.zemin },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Görevler",
          tabBarIcon: ({ color, size }) => <Ionicons name="checkbox-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="takvim"
        options={{
          title: "Takvim",
          tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" color={color} size={size} />,
        }}
      />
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
