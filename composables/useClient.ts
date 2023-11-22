import { useQuery } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import type { Client } from '~~/interfaces/client';
import { useClientStore } from '~~/store/clients';

const { user } = useAuth();
const getClient = async (): Promise<Client> => {
  const response = await $fetch<Client>(
    `${config.BASE_URL_API}/clients/supervisor`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return response;
};

export const useClient = () => {
  const store = useClientStore();
  const { client } = storeToRefs(store);

  const { data, isLoading } = useQuery(['client'], () => getClient(), {
    staleTime: 1000 * 60 * 5,
  });

  watch(
    data,
    (value) => {
      store.setClient(value!);
    },
    { immediate: true },
  );

  return {
    client,
    isLoading,
  };
};
