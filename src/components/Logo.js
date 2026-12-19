import { Image, Pressable } from "react-native";
import { useRouter } from "expo-router";

// Başlıktaki logo: basınca ana sayfaya (Görevler) döner.
export default function Logo() {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.replace("/")}
      accessibilityRole="link"
      accessibilityLabel="Ana sayfaya git"
      style={{ marginHorizontal: 12 }}
    >
      <Image source={require("../../assets/images/logo-kucuk.png")} style={{ width: 30, height: 30, borderRadius: 8 }} />
    </Pressable>
  );
}
