import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform, StyleSheet } from "react-native";

export type CartItem = {
  productId: string;
  name: string;
  quantity: number;
};

const STORAGE_KEY = "cartItems";

export async function loadCart(): Promise<CartItem[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch (e) {
    console.log("Lỗi đọc giỏ hàng:", e);
    return [];
  }
}

export async function saveCart(items: CartItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.log("Lỗi lưu giỏ hàng:", e);
  }
}

export async function addToCart(
  current: CartItem[],
  product: { id: string; name: string }
): Promise<CartItem[]> {
  const next = [...current];
  const idx = next.findIndex((it) => it.productId === product.id);
  if (idx >= 0) {
    next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
  } else {
    next.unshift({ productId: product.id, name: product.name, quantity: 1 });
  }
  await saveCart(next);
  return next;
}

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F6F7",
  },
  header: {
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#EEEFF1",
  },
  title: { fontSize: 24, fontWeight: "800", color: "#202124" },
  sub: { color: "#5F6368", marginTop: 2 },

  content: { padding: 12 },

  sectionTitle: { fontSize: 18, fontWeight: "700", marginVertical: 8 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E0E3E7",
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
      },
      android: { elevation: 2 },
    }),
  },
  productName: { fontSize: 16, color: "#202124" },

  btn: {
    paddingHorizontal: 12,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#1E88E5",
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },
});
