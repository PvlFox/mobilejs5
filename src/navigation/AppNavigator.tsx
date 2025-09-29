import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import AddTaskScreen from "../screens/AddTaskScreen";
import TaskDetailsScreen from "../screens/TaskDetailsScreen";
import { Task } from "../types/Task";

export type RootStackParamList = {
  Home: undefined;
  AddTask: undefined;
  TaskDetails: { id: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type Props = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function AppNavigator({ tasks, setTasks }: Props) {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home">
        {(props) => <HomeScreen {...props} tasks={tasks} setTasks={setTasks} />}
      </Stack.Screen>

      <Stack.Screen name="AddTask">
        {(props) => <AddTaskScreen {...props} tasks={tasks} setTasks={setTasks} />}
      </Stack.Screen>

      <Stack.Screen name="TaskDetails">
        {(props) => <TaskDetailsScreen {...props} tasks={tasks} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
