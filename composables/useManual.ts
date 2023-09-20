import { useQuery } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import { File } from '~~/interfaces/files';
import { useFileStore } from '~~/store/files';

const { user } = useAuth();
const getManual = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/manuals`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return res;
};

export const useManual = () => {
  const store = useFileStore();
  const { manuals } = storeToRefs(store);

  const { data, isLoading } = useQuery(['manuals'], () => getManual(), {
    staleTime: 1000 * 60 * 5,
  });

  watch(
    data,
    (value) => {
      store.setManuals(value!);
    },
    { immediate: true },
  );

  return {
    manuals,
    isLoading,
  };
};
