import {
  Settings,
  styles as baseStyles,
  loadSettings,
  saveSettings,
} from "@/hooks/homework06";
import React, { useEffect, useState } from "react";
import { Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homework06() {
  const [settings, setSettings] = useState<Settings>({
    username: "",
    email: "",
    notificationsEnabled: true,
  });

  useEffect(() => {
    (async () => {
      const s = await loadSettings();
      setSettings(s);
    })();
  }, []);

  useEffect(() => {
    if (settings.username === "" && settings.email === "") return;
    saveSettings(settings);
  }, [settings]);

  const onChangeName = (v: string) =>
    setSettings((prev) => ({ ...prev, username: v }));

  const onChangeEmail = (v: string) =>
    setSettings((prev) => ({ ...prev, email: v }));

  const onToggleNotif = (v: boolean) =>
    setSettings((prev) => ({ ...prev, notificationsEnabled: v }));

  return (
    <SafeAreaView style={baseStyles.screen}>
      <View style={baseStyles.header}>
        <Text style={baseStyles.title}>Cài đặt</Text>
      </View>

      <View style={baseStyles.content}>
        <View style={baseStyles.field}>
          <Text style={baseStyles.label}>Tên hiển thị</Text>
          <TextInput
            value={settings.username}
            onChangeText={onChangeName}
            placeholder="Guest"
            placeholderTextColor="#9AA0A6"
            style={baseStyles.input}
            returnKeyType="done"
          />
        </View>

        <View style={baseStyles.field}>
          <Text style={baseStyles.label}>Email</Text>
          <TextInput
            value={settings.email}
            onChangeText={onChangeEmail}
            placeholder="guest@gmail.com"
            placeholderTextColor="#9AA0A6"
            style={baseStyles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="done"
          />
        </View>

        <View style={baseStyles.divider} />

        <View style={baseStyles.row}>
          <Text style={baseStyles.rowText}>Nhận thông báo</Text>
          <Switch
            value={settings.notificationsEnabled}
            onValueChange={onToggleNotif}
            trackColor={{ false: "#9E9E9E", true: "#1565C0" }}
            thumbColor={settings.notificationsEnabled ? "#2196F3" : "#F1F1F1"}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
