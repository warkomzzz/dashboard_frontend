import { useQuery } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import { File } from '~~/interfaces/files';
import { useFileStore } from '~~/store/files';

const { user } = useAuth();
const getDocument = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/documents`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return res;
};

export const useDocument = () => {
  const store = useFileStore();
  const { documents } = storeToRefs(store);

  const { data, isLoading } = useQuery(['documents'], () => getDocument(), {
    staleTime: 1000 * 60 * 5,
  });

  watch(
    data,
    (value) => {
      store.setDocuments(value!);
    },
    { immediate: true },
  );

  return {
    documents,
    isLoading,
  };
};
