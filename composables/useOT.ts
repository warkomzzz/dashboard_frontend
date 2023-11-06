import { storeToRefs } from 'pinia';
import { useQuery } from '@tanstack/vue-query';
import { useAuth } from './useAuth';
import { useFileStore } from '~~/store/files';
import { File } from '~~/interfaces/files';

const { user } = useAuth();

const getOT = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/OT`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return res;
};

export const useOT = () => {
  const store = useFileStore();
  const { OT } = storeToRefs(store);

  const { data, isLoading } = useQuery(
    ['OT'],
    () => getOT(),
    {
      staleTime: 1000 * 60 * 5,
    },
  );

  watch(data, (value) => {
    store.setOT(value!);
  });
  return {
    OT,
    isLoading,
  };
};
