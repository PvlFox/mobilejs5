import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Task } from "../types/Task";

type Props = NativeStackScreenProps<RootStackParamList, "AddTask"> & {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function AddTaskScreen({ navigation, tasks, setTasks }: Props) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"normal" | "high">("normal");
  const [description, setDescription] = useState("");

  const saveTask = () => {
    if (!title.trim()) {
      alert("Введите название задачи");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title,
      description,
      priority,
      completed: false,
      completedAt: null,
      createdAt: Date.now(),
    };

    setTasks([...tasks, newTask]);
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Название задачи:</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Введите задачу"
        style={styles.input}
      />

      <Text style={styles.label}>Описание:</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Введите описание"
        style={[styles.input, { height: 80 }]}
        multiline
      />

      <Text style={styles.label}>Приоритет:</Text>
      <View style={styles.priorityRow}>
        <TouchableOpacity
          onPress={() => setPriority("normal")}
          style={[
            styles.priorityButton,
            priority === "normal" && styles.priorityButtonActive,
          ]}
        >
          <Text
            style={[
              styles.priorityText,
              priority === "normal" && styles.priorityTextActive,
            ]}
          >
            Обычная
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setPriority("high")}
          style={[
            styles.priorityButton,
            priority === "high" && styles.priorityButtonActive,
          ]}
        >
          <Text
            style={[
              styles.priorityText,
              priority === "high" && styles.priorityTextActive,
            ]}
          >
            Важная
          </Text>
        </TouchableOpacity>
      </View>

      <Button title="Сохранить" onPress={saveTask} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginTop: 5,
  },
  priorityRow: {
    flexDirection: "row",
    marginVertical: 10,
  },
  priorityButton: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: "#007AFF",
    borderRadius: 6,
    marginRight: 10,
    alignItems: "center",
  },
  priorityButtonActive: {
    backgroundColor: "#007AFF",
  },
  priorityText: {
    color: "#007AFF",
    fontWeight: "600",
  },
  priorityTextActive: {
    color: "white",
  },
});
