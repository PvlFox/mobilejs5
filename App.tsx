import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { Task } from "./src/types/Task";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GestureHandlerRootView } from "react-native-gesture-handler"; 

const STORAGE_KEY = "@tasks";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    async function loadTasks() {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          setTasks(JSON.parse(json));
        } else {
          setTasks([
            {
              id: 1,
              title: "Выполнить практические работы на первый рейтинг",
              priority: "high",
              completed: false,
              completedAt: null,
              createdAt: Date.now(),
              description: "",
            },
          ]);
        }
      } catch (e) {
        console.error("Ошибка загрузки задач из AsyncStorage", e);
      }
    }
    loadTasks();
  }, []);

  useEffect(() => {
    async function saveTasks() {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (e) {
        console.error("Ошибка сохранения задач в AsyncStorage", e);
      }
    }
    saveTasks();
  }, [tasks]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}> 
      <NavigationContainer>
        <AppNavigator tasks={tasks} setTasks={setTasks} />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
