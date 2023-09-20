import { storeToRefs } from 'pinia';
import { useQuery } from '@tanstack/vue-query';
import { useAuth } from './useAuth';
import { useFileStore } from '~~/store/files';
import { File } from '~~/interfaces/files';

const { user } = useAuth();

const getPlan = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/plans`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  });

  return res;
};

export const usePlan = () => {
  const store = useFileStore();
  const { plans } = storeToRefs(store);

  const { data, isLoading } = useQuery(['plans'], () => getPlan(), {
    staleTime: 1000 * 60 * 5,
  });

  watch(data, (value) => {
    store.setPlans(value!);
  });
  return {
    plans,
    isLoading,
  };
};
