import { useWorkOrderStore } from '~/stores/workorders';
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import type { WorkOrder } from '~~/interfaces/workorder';

const { user } = useAuth();

const getWorkOrder = async (id: string): Promise<WorkOrder> => {

  const response = await $fetch<WorkOrder>(`${config.BASE_URL_API}/work-order/${id}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  });
  return response;
};

const updateWorkOrders = async (id: string, workOrder: WorkOrder): Promise<WorkOrder> => {
  const response = await $fetch<WorkOrder>(`${config.BASE_URL_API}/work-order/${id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: workOrder,
  });

  return response;
};

export const useWorkOrder = (id: string) => {
  const store = useWorkOrderStore();
  const { workOrder } = storeToRefs(store);

  const { data, isLoading } = useQuery(['workOrder'], () => getWorkOrder(id));
  const queryClient = useQueryClient();

  const updateWorkOrderMutation = useMutation((workOrder: WorkOrder) => updateWorkOrders(id, workOrder), {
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
    if (value) store.setWorkOrder(value!);
  }, { immediate: true });


  return {
    workOrder,
    isLoading,
    updateWorkOrderMutation: updateWorkOrderMutation.mutateAsync,
  };
};
