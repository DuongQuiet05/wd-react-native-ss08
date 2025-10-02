import { loadNightMode, makeStyles, saveNightMode } from "@/hooks/homework02";
import React, { useEffect, useMemo, useState } from "react";
import { StatusBar, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homework02() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await loadNightMode();
      setIsDark(saved);
    })();
  }, []);

  const styles = useMemo(() => makeStyles(isDark), [isDark]);

  const onToggle = async (val: boolean) => {
    setIsDark(val);
    await saveNightMode(val);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Chế độ ban đêm</Text>
          <Switch
            value={isDark}
            onValueChange={onToggle}
            trackColor={{ false: "#9E9E9E", true: "#1565C0" }}
            thumbColor={isDark ? "#2196F3" : "#F1F1F1"}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
