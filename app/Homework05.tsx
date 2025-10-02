import { Todo, loadTodos, saveTodos, styles } from "@/hooks/homework05";
import React, { useEffect, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homework05() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    (async () => {
      const data = await loadTodos();
      setTodos(data);
    })();
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = () => {
    const t = text.trim();
    if (!t) return;
    setTodos((prev) => [
      { id: Date.now(), text: t, completed: false },
      ...prev,
    ]);
    setText("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, completed: !it.completed } : it
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((it) => it.id !== id));
  };

  const renderItem = ({ item }: { item: Todo }) => (
    <Pressable onPress={() => toggleTodo(item.id)} style={styles.item}>
      <Text style={[styles.itemText, item.completed && styles.itemTextDone]}>
        {item.text}
      </Text>

      <Pressable onPress={() => deleteTodo(item.id)} style={styles.btnDelete}>
        <Text style={styles.deleteX}>×</Text>
      </Pressable>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.row}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Thêm công việc mới..."
          placeholderTextColor="#9AA0A6"
          style={styles.input}
          returnKeyType="done"
          onSubmitEditing={addTodo}
        />
        <Pressable onPress={addTodo} style={styles.btnAdd}>
          <Text style={styles.btnText}>THÊM</Text>
        </Pressable>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}
