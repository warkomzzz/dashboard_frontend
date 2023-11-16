import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/vue-query";
import { storeToRefs } from "pinia";
import { useTaskStore } from "~~/store/tasks";

const { user } = useAuth();

const getTasks = async () => {
  const response = await $fetch<any[]>(`${config.BASE_URL_API}/tasks`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    }
  });

  return response;
}

const createTasks = async (data: any) => {
  const response = await $fetch(`${config.BASE_URL_API}/tasks`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${user.value.token}`
    },
    body: data
  })

  return response;
};

export const useTasks = () => {

  const store = useTaskStore();
  const { tasks } = storeToRefs(store);

  const { data, isLoading} = useQuery(['tasks'], () => getTasks(), {
    staleTime: 1000 * 60 * 5,
  });

  const queryclient = useQueryClient();

  const mutation = useMutation(createTasks, {
    onSuccess: (task: any) => {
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

  watch(data, (value) => {
    store.setTasks(value);
  });

  return {
    tasks,
    isLoading,
    addTasksMutate: mutation.mutateAsync,
  }

}
