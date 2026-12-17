import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// SEKME DÜZENİ: (tabs) klasöründeki her dosya bir sekme olur.
export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#1F4E79" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Görevler",
          tabBarIcon: ({ color, size }) => <Ionicons name="checkbox-outline" color={color} size={size} />,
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
