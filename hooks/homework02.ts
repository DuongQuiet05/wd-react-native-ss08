import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform, StyleSheet } from "react-native";

const STORAGE_KEY = "nightMode";

export const loadNightMode = async (): Promise<boolean> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as boolean) : false;
  } catch (e) {
    console.log("Lỗi khi đọc night mode:", e);
    return false;
  }
};

export const saveNightMode = async (value: boolean): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch (e) {
    console.log("Lỗi khi lưu night mode:", e);
  }
};

export const makeStyles = (isDark: boolean) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: isDark ? "#121212" : "#F5F6F7",
    },
    row: {
      paddingHorizontal: 16,
      paddingVertical: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    label: {
      fontSize: 16,
      color: isDark ? "#E3E3E3" : "#202124",
    },
    card: {
      margin: 12,
      borderRadius: 10,
      backgroundColor: isDark ? "#1C1C1C" : "#FFFFFF",
      borderWidth: 1,
      borderColor: isDark ? "#292929" : "#E0E3E7",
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
  });
