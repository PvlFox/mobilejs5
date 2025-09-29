import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Task } from "../types/Task";

type Props = NativeStackScreenProps<RootStackParamList, "TaskDetails"> & {
  tasks: Task[];
};

export default function TaskDetailsScreen({ route, tasks }: Props) {
  const { id } = route.params;
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <View style={styles.center}>
        <Text>Задача не найдена</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{task.title}</Text>

      <Text style={styles.label}>Описание:</Text>
      <Text style={styles.description}>
        {task.description?.trim() ? task.description : "Нет описания"}
      </Text>

      <Text style={styles.label}>Приоритет:</Text>
      <Text style={styles.value}>
        {task.priority === "high" ? "Важная 🔹" : "Обычная"}
      </Text>

      <Text style={styles.label}>Статус:</Text>
      <Text style={styles.value}>
        {task.completed ? "Выполнена" : "Не выполнена"}
      </Text>

      {task.completed && task.completedAt && (
        <>
          <Text style={styles.label}>Дата выполнения:</Text>
          <Text style={styles.value}>
            {new Date(task.completedAt).toLocaleString()}
          </Text>
        </>
      )}

      <Text style={styles.label}>Дата создания:</Text>
      <Text style={styles.value}>
        {new Date(task.createdAt).toLocaleString()}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },
  label: {
    fontWeight: "600",
    marginTop: 15,
    fontSize: 16,
  },
  value: {
    fontSize: 16,
    marginTop: 5,
  },
  description: {
    fontSize: 16,
    marginTop: 5,
    fontStyle: "italic",
  },
});
