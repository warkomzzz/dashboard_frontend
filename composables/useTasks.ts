import { useMutation, useQuery, useQueryClient } from "@tanstack/vue-query";
import { storeToRefs } from "pinia";
import type { Task, TaskForm } from "~~/interfaces/task";
import { useTaskStore } from "~~/store/tasks";

const { user } = useAuth();

const getTasks = async () => {
  const response = await $fetch<Task[]>(`${config.BASE_URL_API}/tasks`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`
    }
  });

  return response;
};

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

const updateTask = async (data: TaskForm) => {
  const response = await $fetch<Task>(`${config.BASE_URL_API}/tasks/${data._id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${user.value.token}`
    },
    body: data
  })

  return response;
};

const updateTaskStatus = async ({id, status}: {id: string, status: string}): Promise<Task> => {
  const response = await $fetch<Task>(`${config.BASE_URL_API}/tasks/${id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: {
      status,
    },
  })
  return response;
}

export const useTasks = () => {
  const store = useTaskStore();
  const { tasks } = storeToRefs(store);

  const { data, isLoading } = useQuery(['tasks'], () => getTasks());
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

  const updateTaskMutation = useMutation(updateTask, {
    onSuccess: (task: Task) => {
      queryclient.invalidateQueries({
        queryKey: ['tasksByOrder'],
        exact: false,
      });
      queryclient.invalidateQueries({
        queryKey: ['tasks'],
        exact: true,
      });
      queryclient.refetchQueries(['tasksByOrder'], {
        exact: false,
      });
      queryclient.refetchQueries(['tasks'], {
        exact: true,
      });
      queryclient.removeQueries(['tasksByOrder', task._id]);
    },
  });

  const updateTaskStatusMutation = useMutation(updateTaskStatus, {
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
  })



  watch(data, (value) => {
    store.setTasks(value as Task[]);
  }, { immediate: true });


  return {
    tasks,
    addTasksMutate: mutation.mutateAsync,
    isLoading,
    updateTaskMutate: updateTaskMutation.mutate,
    updateTaskStatusMutate: updateTaskStatusMutation.mutate,
  }

}
