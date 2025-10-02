import { CartItem, addToCart, loadCart, styles } from "@/hooks/homework07";
import React, { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PRODUCTS = [
  { id: "p1", name: "Laptop Pro" },
  { id: "p2", name: "Chuột không dây" },
  { id: "p3", name: "Bàn phím cơ" },
];

export default function Homework07() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    (async () => {
      const data = await loadCart();
      setCart(data);
    })();
  }, []);

  const handleAdd = async (id: string, name: string) => {
    const next = await addToCart(cart, { id, name });
    setCart(next);
    Alert.alert("Thành công", `Đã thêm "${name}" vào giỏ!`);
  };

  const CartSummary = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Giỏ hàng của bạn</Text>
      <Text style={styles.sub}>
        {cart.length === 0
          ? "Giỏ hàng trống."
          : cart
              .map((it) => `- ${it.name} (Số lượng: ${it.quantity})`)
              .join("\n")}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <CartSummary />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Danh sách sản phẩm</Text>

        {PRODUCTS.map((p) => (
          <View key={p.id} style={styles.card}>
            <Text style={styles.productName}>{p.name}</Text>

            <Pressable
              onPress={() => handleAdd(p.id, p.name)}
              style={styles.btn}
            >
              <Text style={styles.btnText}>THÊM VÀO GIỎ</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
