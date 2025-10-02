import {
  handleLoad,
  handleRemove,
  handleSave,
  styles,
} from "@/hooks/homework01_04";
import React, { useEffect, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homework01() {
  const [name, setName] = useState("");

  useEffect(() => {
    (async () => {
      const saved = await handleLoad();
      if (saved) setName(saved);
    })();
  }, []);

  const onSave = async () => {
    await handleSave(name);
  };

  const onForget = async () => {
    await handleRemove();
    setName("");
  };

  const disabled = name.trim().length === 0;

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.label}>Nhập tên của bạn:</Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ví dụ: An Nguyễn"
          placeholderTextColor="#9AA0A6"
          style={styles.input}
          returnKeyType="done"
          onSubmitEditing={onSave}
        />

        <Pressable
          onPress={onSave}
          disabled={disabled}
          style={({ pressed }) => [
            styles.button,
            disabled && styles.buttonDisabled,
            pressed && !disabled && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>LƯU</Text>
        </Pressable>

        {name ? (
          <>
            <Text style={styles.welcome}>Chào mừng trở lại, {name}!</Text>

            <Pressable
              onPress={onForget}
              style={({ pressed }) => [
                styles.button,
                styles.buttonDanger,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>QUÊN TÔI</Text>
            </Pressable>
          </>
        ) : null}
      </View>
    </SafeAreaView>
  );
}
