import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { Task, TaskForm } from '~~/interfaces/task'
import { useTaskStore } from '~/stores/tasks'

async function getTasks() {
  const { user } = useAuth()
  const response = await $fetch<Task[]>(`${config.BASE_URL_API}/tasks`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return response
}

async function createTasks(data: TaskForm) {
  const { user } = useAuth()
  const response = await $fetch<Task>(`${config.BASE_URL_API}/tasks`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: data,
  })

  return response
}

async function updateTask(data: TaskForm) {
  const { user } = useAuth()
  const response = await $fetch<Task>(`${config.BASE_URL_API}/tasks/${data._id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: data,
  })

  return response
}

async function updateTaskStatus({ id, status }: { id: string, status: string }): Promise<Task> {
  const { user } = useAuth()
  const response = await $fetch<Task>(`${config.BASE_URL_API}/tasks/${id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: {
      status,
    },
  })
  return response
}

export function useTasks() {
  const store = useTaskStore()
  const { tasks } = storeToRefs(store)

  const { data, isLoading } = useQuery(['tasks'], () => getTasks())
  const queryclient = useQueryClient()

  const mutation = useMutation(createTasks, {
    onSuccess: (task: Task) => {
      queryclient.invalidateQueries({
        queryKey: ['tasks'],
        exact: false,
      })
      queryclient.refetchQueries(['tasks'], {
        exact: false,
      })
      queryclient.removeQueries(['task', task._id])
    },
  })

  const updateTaskMutation = useMutation(updateTask, {
    onSuccess: (task: Task) => {
      queryclient.invalidateQueries({
        queryKey: ['tasksByOrder'],
        exact: false,
      })
      queryclient.invalidateQueries({
        queryKey: ['tasks'],
        exact: true,
      })
      queryclient.refetchQueries(['tasksByOrder'], {
        exact: false,
      })
      queryclient.refetchQueries(['tasks'], {
        exact: true,
      })
      queryclient.removeQueries(['tasksByOrder', task._id])
    },
  })

  const updateTaskStatusMutation = useMutation(updateTaskStatus, {
    onSuccess: (task: Task) => {
      queryclient.invalidateQueries({
        queryKey: ['tasks'],
        exact: false,
      })
      queryclient.refetchQueries(['tasks'], {
        exact: false,
      })
      queryclient.removeQueries(['task', task._id])
    },
  })

  watch(data, (value) => {
    store.setTasks(value as Task[])
  }, { immediate: true })

  return {
    tasks,
    addTasksMutate: mutation.mutateAsync,
    isLoading,
    updateTaskMutate: updateTaskMutation.mutate,
    updateTaskStatusMutate: updateTaskStatusMutation.mutateAsync,
  }
}
