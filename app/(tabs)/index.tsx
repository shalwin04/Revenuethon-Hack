import { Task, useTaskContext } from "@/contexts/TaskContext";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const [taskInput, setTaskInput] = useState("");
  const { addTask, getExecutedTasks } = useTaskContext();
  const executedTasks = getExecutedTasks();

  const handleAddTask = () => {
    if (taskInput.trim() === "") {
      Alert.alert("Error", "Please enter a task");
      return;
    }

    addTask(taskInput);
    setTaskInput("");
    Alert.alert(
      "Task Added",
      "Your task has been sent to the agent for review. Check the Manage tab to approve it."
    );
  };

  const renderTask = ({ item }: { item: Task }) => (
    <View className="border border-black rounded-md p-3 mb-3">
      <Text className="text-black font-semibold text-base">{item.text}</Text>
      <Text className="text-xs text-gray-500 mt-1">
        Status:{" "}
        {item.status === "pending"
          ? "Processing..."
          : item.status.charAt(0).toUpperCase() + item.status.slice(1)}
      </Text>
      {item.agentResponse && (
        <Text className="text-sm text-black mt-2">{item.agentResponse}</Text>
      )}
    </View>
  );

  return (
    <View className="flex-1 bg-white">
      {/* Header Section */}
      <View className="px-4 pt-16 pb-6">
        <Text className="text-2xl font-bold text-black text-center mb-4">
          Agentic ToDo
        </Text>
        <View className="h-px bg-black mb-6" />
      </View>

      {/* Task Input Section */}
      <View className="px-4 mb-6">
        <TextInput
          className="border border-black rounded-md p-3 w-full text-black text-base min-h-24"
          placeholder="Type your task here..."
          placeholderTextColor="#666"
          value={taskInput}
          onChangeText={setTaskInput}
          multiline
          textAlignVertical="top"
        />
        <TouchableOpacity
          className="mt-4 bg-white border border-black px-4 py-3 rounded-md"
          onPress={handleAddTask}
        >
          <Text className="text-black text-center font-medium text-base">
            Add Task
          </Text>
        </TouchableOpacity>
      </View>

      {/* Task List Section */}
      <View className="flex-1 px-4">
        <Text className="text-lg font-semibold text-black mb-4">
          Your Tasks ({executedTasks.length})
        </Text>

        {executedTasks.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <Text className="text-gray-500 text-center">
              No tasks yet. Add your first task above!{"\n"}Tasks will appear
              here after approval.
            </Text>
          </View>
        ) : (
          <FlatList
            data={executedTasks}
            keyExtractor={(item) => item.id}
            renderItem={renderTask}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </View>
  );
}
