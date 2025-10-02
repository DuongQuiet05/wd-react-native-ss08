import { loadUserV2, saveUserV2 } from "@/hooks/homework08";
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homework08() {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");

  useEffect(() => {
    (async () => {
      const u = await loadUserV2();
      if (u) {
        setFirst(u.user.firstName);
        setLast(u.user.lastName);
      }
    })();
  }, []);

  const onSave = async () => {
    await saveUserV2(first.trim(), last.trim());
  };

  return (
    <SafeAreaView style={s.screen}>
      <Text style={s.title}>Migration v1 → v2</Text>

      <View style={s.field}>
        <Text style={s.label}>First name</Text>
        <TextInput
          value={first}
          onChangeText={setFirst}
          style={s.input}
          placeholder="John"
        />
      </View>

      <View style={s.field}>
        <Text style={s.label}>Last name</Text>
        <TextInput
          value={last}
          onChangeText={setLast}
          style={s.input}
          placeholder="Doe"
        />
      </View>

      <Pressable onPress={onSave} style={s.btn}>
        <Text style={s.btnText}>LƯU V2</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, padding: 16, backgroundColor: "#F5F6F7", gap: 12 },
  title: { fontSize: 22, fontWeight: "800", color: "#202124", marginBottom: 6 },
  field: { gap: 6 },
  label: { color: "#5F6368" },
  input: {
    height: 44,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E0E3E7",
    paddingHorizontal: 12,
  },
  btn: {
    marginTop: 8,
    height: 48,
    borderRadius: 10,
    backgroundColor: "#1E88E5",
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },
});
