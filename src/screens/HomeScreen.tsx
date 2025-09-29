import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Button,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Task } from "../types/Task";
import { Swipeable } from "react-native-gesture-handler";

type Props = NativeStackScreenProps<RootStackParamList, "Home"> & {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

const FILTERS = {
  ALL: "all",
  HIGH: "high",
  COMPLETED: "completed",
} as const;

type FilterType = keyof typeof FILTERS;

export default function HomeScreen({ navigation, tasks, setTasks }: Props) {
  const [filter, setFilter] = useState<FilterType>("ALL");

  const filteredTasks = tasks
    .filter((task) => {
      if (filter === "ALL") return true;
      if (filter === "HIGH") return task.priority === "high";
      if (filter === "COMPLETED") return task.completed;
      return true;
    })
    .sort((a, b) => {
      // Сортируем: сначала невыполненные, потом выполненные по дате выполнения
      if (a.completed === b.completed) {
        if (!a.completed) return 0;
        return (a.completedAt ?? 0) - (b.completedAt ?? 0);
      }
      return a.completed ? 1 : -1;
    });

  const toggleCompleted = (id: number) => {
    setTasks(
      tasks
        .map((task) => {
          if (task.id === id) {
            const completed = !task.completed;
            return {
              ...task,
              completed,
              completedAt: completed ? Date.now() : null,
            };
          }
          return task;
        })
        .sort((a, b) => {
          if (a.completed === b.completed) {
            if (!a.completed) return 0;
            return (a.completedAt ?? 0) - (b.completedAt ?? 0);
          }
          return a.completed ? 1 : -1;
        })
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const renderRightActions = (id: number) => (
    <TouchableOpacity onPress={() => deleteTask(id)} style={styles.deleteButton}>
      <Text style={styles.deleteButtonText}>Удалить</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        <Button
          title="Все"
          onPress={() => setFilter("ALL")}
          color={filter === "ALL" ? "#007AFF" : undefined}
        />
        <Button
          title="Важные"
          onPress={() => setFilter("HIGH")}
          color={filter === "HIGH" ? "#007AFF" : undefined}
        />
        <Button
          title="Выполненные"
          onPress={() => setFilter("COMPLETED")}
          color={filter === "COMPLETED" ? "#007AFF" : undefined}
        />
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Swipeable renderRightActions={() => renderRightActions(item.id)}>
            <TouchableOpacity
              style={styles.taskRow}
              onPress={() => navigation.navigate("TaskDetails", { id: item.id })}
              onLongPress={() => toggleCompleted(item.id)}
            >
              <Text
                style={[styles.taskText, item.completed && styles.taskCompleted]}
              >
                {item.title} {item.priority === "high" ? "🔹" : ""}
              </Text>
            </TouchableOpacity>
          </Swipeable>
        )}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddTask")}
      >
        <Text style={styles.addButtonText}>Добавить задачу</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  taskRow: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    justifyContent: "space-between",
  },
  taskText: {
    fontSize: 16,
  },
  taskCompleted: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  deleteButton: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    height: "100%",
    borderRadius: 4,
  },
  deleteButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  addButton: {
    marginBottom: 60,
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  addButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});
