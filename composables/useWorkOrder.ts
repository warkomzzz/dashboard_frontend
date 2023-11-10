import { storeToRefs } from 'pinia';
import { useQuery } from '@tanstack/vue-query';
import { useAuth } from './useAuth';
import { useWorkOrderStore } from '~~/store/workorders';

const { user } = useAuth();

const getWorkOrders = async (): Promise<Worker[]> => {
  const res = await $fetch<Worker[]>(
    `${config.BASE_URL_API}/work-order`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return res;
};

export const useWorkOrder = () => {
  const store = useWorkOrderStore();
  const { workOrders } = storeToRefs(store);

  const { data, isLoading } = useQuery(
    ['WorkOrders'],
    () => getWorkOrders(),
    {
      staleTime: 1000 * 60 * 5,
    },
  );

  watch(data, (value) => {
    store.setWorkOrder(value);
  });
  return {
    workOrders,
    isLoading,
  };
};
