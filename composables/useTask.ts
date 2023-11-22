import type { Task } from "~~/interfaces/task";
import { useAuth } from "~/composables/useAuth";
import { useQuery } from "@tanstack/vue-query";
import { useTaskStore } from "~~/store/tasks";
import { storeToRefs } from "pinia";

const { user } = useAuth();

const getTasks = async (workOrderId: string): Promise<Task[]> => {
  const response = await $fetch<Task[]>(`${config.BASE_URL_API}/tasks?workOrderId=${workOrderId}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    }
  })

  return response;
};

export const useTask = (workOrderId: string) => {
  const store = useTaskStore();
  const { tasks } = storeToRefs(store);

  const { data, isLoading } = useQuery(['tasks'], () => getTasks(workOrderId));

  watch(data, (value) => {
    store.setTasks(value!);
  })

    return {
      tasks,
      isLoading,
    };
};
