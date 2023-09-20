import { storeToRefs } from 'pinia';
import { useQuery } from '@tanstack/vue-query';
import { useAuth } from './useAuth';
import { useFileStore } from '~~/store/files';
import { File } from '~~/interfaces/files';

const { user } = useAuth();

const getRespaldo = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/respaldos`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return res;
};

export const useRespaldo = () => {
  const store = useFileStore();
  const { respaldos } = storeToRefs(store);

  const { data, isLoading } = useQuery(['respaldos'], () => getRespaldo(), {
    staleTime: 1000 * 60 * 5,
  });

  watch(data, (value) => {
    store.setRespaldos(value!);
  });
  return {
    respaldos,
    isLoading,
  };
};
