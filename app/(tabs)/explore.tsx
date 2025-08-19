import { Task, useTaskContext } from "@/contexts/TaskContext";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function TaskManagementScreen() {
  const { getPendingApprovalTasks, approveTask, cancelTask } = useTaskContext();
  const pendingTasks = getPendingApprovalTasks();

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openTaskDetail = (task: Task) => {
    setSelectedTask(task);
    setModalVisible(true);
  };

  const handleApproveTask = () => {
    if (selectedTask) {
      Alert.alert("Task Approved", `Agent will execute: ${selectedTask.text}`);
      approveTask(selectedTask.id);
    }
    setModalVisible(false);
    setSelectedTask(null);
  };

  const handleCancelTask = () => {
    if (selectedTask) {
      Alert.alert(
        "Task Cancelled",
        `Task "${selectedTask.text}" has been cancelled`
      );
      cancelTask(selectedTask.id);
    }
    setModalVisible(false);
    setSelectedTask(null);
  };

  const renderPendingTask = ({ item }: { item: Task }) => (
    <TouchableOpacity
      className="border border-black rounded-md p-3 mb-3"
      onPress={() => openTaskDetail(item)}
    >
      <Text className="text-black font-semibold text-base mb-1">
        {item.text}
      </Text>
      <Text className="text-xs text-gray-500 mb-2">Status: Needs Approval</Text>
      <Text className="text-sm text-black mb-2">{item.agentPlan}</Text>
      {item.estimatedCost && (
        <Text className="text-xs text-gray-600">
          Estimated cost: {item.estimatedCost}
        </Text>
      )}
      <View className="mt-2 pt-2 border-t border-gray-200">
        <Text className="text-xs text-gray-500">Tap to approve or cancel</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 pt-16 pb-6">
        <Text className="text-2xl font-bold text-black text-center mb-4">
          Task Management
        </Text>
        <View className="h-px bg-black mb-6" />
      </View>

      {/* Pending Tasks Section */}
      <View className="flex-1 px-4">
        <Text className="text-lg font-semibold text-black mb-4">
          Tasks Awaiting Approval ({pendingTasks.length})
        </Text>

        {pendingTasks.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <Text className="text-gray-500 text-center">
              No tasks pending approval.{"\n"}Add a task from the Add Task tab
              to get started!
            </Text>
          </View>
        ) : (
          <FlatList
            data={pendingTasks}
            keyExtractor={(item) => item.id}
            renderItem={renderPendingTask}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>

      {/* Task Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black bg-opacity-50">
          <View className="bg-white p-5 rounded-t-xl border-t border-black">
            {selectedTask && (
              <>
                <Text className="text-black text-lg font-medium mb-4">
                  {selectedTask.text}
                </Text>

                <View className="mb-4">
                  <Text className="text-black font-semibold mb-2">
                    Agent&apos;s Plan:
                  </Text>
                  <Text className="text-black mb-3">
                    {selectedTask.agentPlan}
                  </Text>

                  {selectedTask.estimatedCost && (
                    <Text className="text-black font-semibold">
                      Estimated Cost: {selectedTask.estimatedCost}
                    </Text>
                  )}
                </View>

                <View className="flex-row justify-between">
                  <TouchableOpacity
                    className="flex-1 px-4 py-3 border border-black rounded-md mx-1"
                    onPress={handleCancelTask}
                  >
                    <Text className="text-black text-center font-medium">
                      Cancel
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    className="flex-1 px-4 py-3 bg-black rounded-md mx-1"
                    onPress={handleApproveTask}
                  >
                    <Text className="text-white text-center font-medium">
                      Approve
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}
