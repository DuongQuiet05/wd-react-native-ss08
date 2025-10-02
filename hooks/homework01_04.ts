import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform, StyleSheet } from "react-native";

const STORAGE_KEY = "userName";

export const handleLoad = async (): Promise<string | null> => {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEY);
    return value ?? null;
  } catch (error) {
    console.log("Lỗi khi đọc:", error);
    return null;
  }
};

export const handleSave = async (name: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, name.trim());
  } catch (error) {
    console.log("Lỗi khi lưu:", error);
  }
};

export const handleRemove = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.log("Lỗi khi xóa:", error);
  }
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F6F7",
  },
  container: {
    padding: 16,
    gap: 12,
  },
  label: {
    fontSize: 16,
    color: "#202124",
    marginBottom: 6,
  },
  input: {
    height: 44,
    borderRadius: 8,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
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
  button: {
    height: 48,
    borderRadius: 6,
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
  buttonDanger: {
    backgroundColor: "#E53935",
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  buttonDisabled: {
    backgroundColor: "#90CAF9",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  welcome: {
    fontSize: 20,
    fontWeight: "700",
    color: "#202124",
    marginTop: 12,
    marginBottom: 4,
  },
});
