import { defineStore } from "pinia";
import type { Task } from "~~/interfaces/task";

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>();

  return {
    tasks,

    setTasks(newTasks: Task[]) {
      tasks.value = newTasks;
    },
  };
});
