import { loadCount, saveCount, styles } from "@/hooks/homework03";
import React, { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homework03() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    (async () => {
      const initial = await loadCount();
      setCount(initial);
    })();
  }, []);

  const decrease = () => {
    setCount((prev) => {
      const next = prev - 1;
      saveCount(next);
      return next;
    });
  };

  const increase = () => {
    setCount((prev) => {
      const next = prev + 1;
      saveCount(next);
      return next;
    });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.number}>{count}</Text>

      <View style={styles.row}>
        <Pressable
          onPress={decrease}
          style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
        >
          <Text style={styles.btnText}>GIẢM (-)</Text>
        </Pressable>

        <Pressable
          onPress={increase}
          style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
        >
          <Text style={styles.btnText}>TĂNG (+)</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
