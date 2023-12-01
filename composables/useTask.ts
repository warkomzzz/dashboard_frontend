import type { Task } from "~~/interfaces/task";
import { useAuth } from "~/composables/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/vue-query";
import { useTaskStore } from "~~/store/tasks";
import { storeToRefs } from "pinia";

const { user } = useAuth();

const getTasks = async (workOrderId: string): Promise<Task[]> => {
  const response = await $fetch<Task[]>(`${config.BASE_URL_API}/tasks/work-order?workOrderId=${workOrderId}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    }
  })

  return response;
};

const deleteTask = async (id: string) => {
  const response = await $fetch<Task>(`${config.BASE_URL_API}/tasks/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${user.value.token}`
    }
  })

  return response
}

export const useTask = (workOrderId: string) => {
  const store = useTaskStore();
  const { tasksByOrder } = storeToRefs(store);
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery(['tasksByOrder'], () => getTasks(workOrderId));

  const deletetaskMutation = useMutation(deleteTask, {
    onSuccess: (task: Task) => {
      queryClient.invalidateQueries({
        queryKey: ['tasksByOrder'],
        exact: false,
      });
      queryClient.refetchQueries(['tasksByOrder'], {
        exact: false,
      });
      queryClient.removeQueries(['tasksByOrder', task._id]);
    },
  })

  watch(data, (value) => {
    store.setTasksByOrder(value!);
  })

  return {
    tasksByOrder,
    isLoading,
    deleteTaskMutate: deletetaskMutation.mutateAsync,
  };
};
