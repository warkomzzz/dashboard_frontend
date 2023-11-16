import { defineStore } from "pinia";

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<any[]>();

  return {
    tasks,

    setTasks(newTasks: any[]) {
      tasks.value = newTasks;
    },
  };
});
