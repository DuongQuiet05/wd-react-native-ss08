import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform, StyleSheet } from "react-native";

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "todos";

export async function loadTodos(): Promise<Todo[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY); // string | null
    return raw ? (JSON.parse(raw) as Todo[]) : [];
  } catch (e) {
    console.log("Lỗi đọc todos:", e);
    return [];
  }
}

export async function saveTodos(todos: Todo[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (e) {
    console.log("Lỗi lưu todos:", e);
  }
}

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F6F7",
    padding: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: "#fff",
    borderRadius: 8,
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
  btnAdd: {
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#1E88E5",
    alignItems: "center",
    justifyContent: "center",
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
  btnText: { color: "#fff", fontWeight: "700" },

  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E0E3E7",
    marginBottom: 10,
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
  itemText: { fontSize: 16, color: "#202124" },
  itemTextDone: { textDecorationLine: "line-through", color: "#777" },

  btnDelete: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#E53935",
    alignItems: "center",
    justifyContent: "center",
  },
  deleteX: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
