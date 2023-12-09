import { defineStore } from "pinia";
import type { Task } from "~~/interfaces/task";

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>();
  const tasksByOrder = ref<Task[]>();

  return {
    tasks,
    tasksByOrder,

    setTasks(newTasks: Task[]) {
      tasks.value = newTasks;
    },

    setTasksByOrder(newTasks: Task[]) {
      tasksByOrder.value = newTasks;
    },
  };
});
