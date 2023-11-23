import { useMutation, useQuery, useQueryClient } from "@tanstack/vue-query";
import { storeToRefs } from "pinia";
import type { Task, TaskForm } from "~~/interfaces/task";
import { useTaskStore } from "~~/store/tasks";

const { user } = useAuth();

const createTasks = async (data: TaskForm) => {
  const response = await $fetch<Task>(`${config.BASE_URL_API}/tasks`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${user.value.token}`
    },
    body: data
  })

  return response;
};

export const useTasks = () => {

  const queryclient = useQueryClient();

  const mutation = useMutation(createTasks, {
    onSuccess: (task: Task) => {
      queryclient.invalidateQueries({
        queryKey: ['tasks'],
        exact: false,
      });
      queryclient.refetchQueries(['tasks'], {
        exact: false,
      });
      queryclient.removeQueries(['task', task._id]);
    },
  });


  return {
    addTasksMutate: mutation.mutateAsync,
  }

}
