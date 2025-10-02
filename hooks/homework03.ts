import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform, StyleSheet } from "react-native";

const STORAGE_KEY = "counterValue";

export async function loadCount(): Promise<number> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as number) : 0;
  } catch (e) {
    console.log("Lỗi đọc counter:", e);
    return 0;
  }
}

export async function saveCount(value: number): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch (e) {
    console.log("Lỗi lưu counter:", e);
  }
}

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F6F7",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  number: {
    fontSize: 96,
    fontWeight: "800",
    color: "#2B2F33",
    marginBottom: 24,
  },
  row: {
    flexDirection: "row",
    gap: 16,
  },
  btn: {
    paddingHorizontal: 16,
    height: 44,
    minWidth: 120,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1E88E5",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 3 },
      },
      android: { elevation: 3 },
    }),
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  btnPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
