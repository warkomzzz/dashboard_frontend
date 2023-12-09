import { storeToRefs } from 'pinia'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { useAuth } from './useAuth'
import { useWorkOrderStore } from '~/stores/workorders'
import type { WorkOrder, WorkerCreate } from '~~/interfaces/workorder'

async function getWorkOrders(): Promise<WorkOrder[]> {
  const { user } = useAuth()
  const response = await $fetch<WorkOrder[]>(`${config.BASE_URL_API}/work-order`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })
  return response
}

async function addWorkOrders(workOrder: WorkerCreate): Promise<WorkOrder> {
  const { user } = useAuth()
  const response = await $fetch<WorkOrder>(`${config.BASE_URL_API}/work-order`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: workOrder,
  })

  return response
}

export function useWorkOrders() {
  const store = useWorkOrderStore()
  const { workOrders } = storeToRefs(store)
  const queryClient = useQueryClient()
  const { data, isLoading } = useQuery(['WorkOrders'], () => getWorkOrders(), {
    staleTime: 1000 * 60 * 5,
  })

  const addWorkOrderMutation = useMutation(addWorkOrders, {
    onSuccess: (workOrder: any) => {
      queryClient.invalidateQueries({
        queryKey: ['WorkOrders'],
        exact: false,
      })
      queryClient.refetchQueries(['WorkOrders'], {
        exact: false,
      })

      queryClient.setQueryData(['WorkOrders', workOrder._id], workOrder)
    },
  })

  watch(data, (value) => {
    store.setWorkOrders(value as WorkOrder[])
  }, { immediate: true })

  return {
    workOrders,
    isLoading,
    addWorkOrderMutation: addWorkOrderMutation.mutateAsync,
  }
}
