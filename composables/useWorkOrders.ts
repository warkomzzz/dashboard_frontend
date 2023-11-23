import { storeToRefs } from 'pinia';
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { useAuth } from './useAuth';
import { useWorkOrderStore } from '~~/store/workorders';
import type { WorkOrder, WorkerCreate } from '~~/interfaces/workorder';

const { user } = useAuth();

const getWorkOrders = async (): Promise<WorkOrder[]> => {
  const response = await $fetch<WorkOrder[]>(`${config.BASE_URL_API}/work-order`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  });
  return response;
};

const addWorkOrders = async (workOrder: WorkerCreate): Promise<WorkOrder> => {
  console.log('workOrder', workOrder)
  const response = await $fetch<WorkOrder>(`${config.BASE_URL_API}/work-order`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: workOrder,
  });

  return response;
}

export const useWorkOrders = () => {
  const store = useWorkOrderStore();
  const { workOrders } = storeToRefs(store);
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery(['WorkOrders'], () => getWorkOrders(), {
    staleTime: 1000 * 60 * 5,
  });

  const addWorkOrderMutation = useMutation(addWorkOrders, {
    onSuccess: (workOrder: any) => {
      queryClient.invalidateQueries({
        queryKey: ['WorkOrders'],
        exact: false,
      });
      queryClient.refetchQueries(['WorkOrders'], {
        exact: false,
      });

      queryClient.setQueryData(['WorkOrders', workOrder._id], workOrder);
    },
  });

  watch(data, (value) => {
    store.setWorkOrders(value as WorkOrder[]);
  }, { immediate: true });


  return {
    workOrders,
    isLoading,
    addWorkOrderMutation: addWorkOrderMutation.mutateAsync,
  };
};
