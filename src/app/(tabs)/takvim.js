import { Redirect } from "expo-router";

// Takvim artık ana sayfa. Eski "/takvim" adresi (yer imi, eski bağlantı) ana sayfaya yönlenir.
export default function EskiTakvim() {
  return <Redirect href="/" />;
}
