import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { Task } from '~~/interfaces/task'
import { useAuth } from '~/composables/useAuth'
import { useTaskStore } from '~/stores/tasks'

async function getTasks(workOrderId: string): Promise<Task[]> {
  const { user } = useAuth()
  const response = await $fetch<Task[]>(`${config.BASE_URL_API}/tasks/work-order?workOrderId=${workOrderId}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return response
}

async function deleteTask(id: string) {
  const { user } = useAuth()
  const response = await $fetch<Task>(`${config.BASE_URL_API}/tasks/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return response
}

export function useTask(workOrderId: string) {
  const store = useTaskStore()
  const { tasksByOrder } = storeToRefs(store)
  const queryClient = useQueryClient()
  const { data, isLoading } = useQuery(['tasksByOrder'], () => getTasks(workOrderId))

  const deletetaskMutation = useMutation(deleteTask, {
    onSuccess: (task: Task) => {
      queryClient.invalidateQueries({
        queryKey: ['tasksByOrder'],
        exact: false,
      })
      queryClient.refetchQueries(['tasksByOrder'], {
        exact: false,
      })
      queryClient.removeQueries(['tasksByOrder', task._id])
    },
  })

  watch(data, (value) => {
    store.setTasksByOrder(value!)
  })

  return {
    tasksByOrder,
    isLoading,
    deleteTaskMutate: deletetaskMutation.mutateAsync,
  }
}
