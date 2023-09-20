import { storeToRefs } from 'pinia';
import { useQuery } from '@tanstack/vue-query';
import { useAuth } from './useAuth';
import { useFileStore } from '~~/store/files';
import { File } from '~~/interfaces/files';

const { user } = useAuth();

const getCertification = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/certifications`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return res;
};

export const useCertification = () => {
  const store = useFileStore();
  const { certifications } = storeToRefs(store);

  const { data, isLoading } = useQuery(
    ['certifications'],
    () => getCertification(),
    {
      staleTime: 1000 * 60 * 5,
    },
  );

  watch(data, (value) => {
    store.setCertifications(value!);
  });
  return {
    certifications,
    isLoading,
  };
};
