import React, { createContext, ReactNode, useContext, useState } from "react";

export interface Task {
  id: string;
  text: string;
  status: "pending" | "awaiting_approval" | "executed" | "failed" | "cancelled";
  agentResponse?: string;
  agentPlan?: string;
  estimatedCost?: string;
  createdAt: Date;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (text: string) => void;
  approveTask: (taskId: string) => void;
  cancelTask: (taskId: string) => void;
  getPendingApprovalTasks: () => Task[];
  getExecutedTasks: () => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const generateAgentPlan = (
    taskText: string
  ): { plan: string; cost?: string } => {
    const lowerText = taskText.toLowerCase();

    if (lowerText.includes("milk")) {
      return {
        plan: "Order 2L milk from Zepto for delivery within 1 hour",
        cost: "₹80",
      };
    } else if (
      lowerText.includes("message") ||
      lowerText.includes("text") ||
      lowerText.includes("birthday")
    ) {
      return {
        plan: "Send a personalized birthday message via WhatsApp",
      };
    } else if (
      lowerText.includes("dentist") ||
      lowerText.includes("appointment")
    ) {
      return {
        plan: "Schedule appointment with Dr. Smith for next Tuesday at 3 PM",
      };
    } else if (lowerText.includes("buy") || lowerText.includes("order")) {
      return {
        plan: "Order item online for delivery",
        cost: "₹150",
      };
    } else if (lowerText.includes("call")) {
      return {
        plan: "Schedule and make phone call at appropriate time",
      };
    } else {
      return {
        plan: "Process task according to requirements",
      };
    }
  };

  const addTask = (text: string) => {
    const { plan, cost } = generateAgentPlan(text);

    const newTask: Task = {
      id: Date.now().toString(),
      text: text.trim(),
      status: "awaiting_approval",
      agentPlan: plan,
      estimatedCost: cost,
      createdAt: new Date(),
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const approveTask = (taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: "pending" as const,
            }
          : task
      )
    );

    // Simulate execution after approval
    setTimeout(() => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                status: "executed" as const,
                agentResponse: getExecutionResponse(task.text),
              }
            : task
        )
      );
    }, 2000);
  };

  const cancelTask = (taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: "cancelled" as const } : task
      )
    );
  };

  const getExecutionResponse = (taskText: string): string => {
    const lowerText = taskText.toLowerCase();
    if (lowerText.includes("milk")) {
      return "Ordered on Zepto ✅";
    } else if (
      lowerText.includes("message") ||
      lowerText.includes("text") ||
      lowerText.includes("birthday")
    ) {
      return "Message sent ✅";
    } else if (lowerText.includes("buy") || lowerText.includes("order")) {
      return "Item ordered online ✅";
    } else if (lowerText.includes("call")) {
      return "Call scheduled ✅";
    } else {
      return "Task processed ✅";
    }
  };

  const getPendingApprovalTasks = () => {
    return tasks.filter((task) => task.status === "awaiting_approval");
  };

  const getExecutedTasks = () => {
    return tasks.filter(
      (task) => task.status === "executed" || task.status === "pending"
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        approveTask,
        cancelTask,
        getPendingApprovalTasks,
        getExecutedTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
