import { useWorkOrderStore } from '@/store/workorders';
import { useQuery } from '@tanstack/vue-query';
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

export const useWorkOrder = (id: string) => {
  const store = useWorkOrderStore();
  const { workOrder } = storeToRefs(store);

  const { data, isLoading } = useQuery(['workOrder'], () => getWorkOrder(id));

  watch(data, (value) => {
    if (value) store.setWorkOrder(value!);
  }, { immediate: true });


  return {
    workOrder,
    isLoading,
  };
};
