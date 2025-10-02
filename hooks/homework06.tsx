import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform, StyleSheet } from "react-native";

export type Settings = {
  username: string;
  email: string;
  notificationsEnabled: boolean;
};

const STORAGE_KEY = "appSettings";

export const DEFAULT_SETTINGS: Settings = {
  username: "Guest",
  email: "",
  notificationsEnabled: true,
};

export async function loadSettings(): Promise<Settings> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch (e) {
    console.log("Lỗi đọc settings:", e);
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(s: Settings): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch (e) {
    console.log("Lỗi lưu settings:", e);
  }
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
  title: { fontSize: 28, fontWeight: "800", color: "#202124" },

  content: { padding: 16 },
  label: { fontSize: 14, color: "#5F6368", marginBottom: 6 },
  input: {
    height: 44,
    borderRadius: 10,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E0E3E7",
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
  field: { marginBottom: 18 },
  divider: {
    height: 1,
    backgroundColor: "#E6E9ED",
    marginVertical: 8,
  },
  row: {
    height: 52,
    paddingHorizontal: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowText: { fontSize: 16, color: "#202124" },
});
