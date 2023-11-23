import { useWorkOrderStore } from '@/store/workorders';
import { useQuery } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import type { WorkOrder } from '~~/interfaces/workorder';

const { user } = useAuth();

const getWorkOrders = async (id: string): Promise<WorkOrder> => {
  const response = await $fetch<WorkOrder>(`${config.BASE_URL_API}/work-order/${id}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  });
  return response;
};

export const useWorkOrder = (id: string) => {

  const store = useWorkOrderStore();
  const { workOrder } = storeToRefs(store);

  const { data, isLoading} = useQuery<WorkOrder>(['workOrder', id], () => getWorkOrders(id));

  watch(data, (value) => {
    store.setWorkOrder(value as WorkOrder);
  }, {
    immediate: true,
  });

  return {
    workOrder,
    isLoading,
  };


};
