import { useMutation } from '@tanstack/vue-query';
import { File } from '@/interfaces/files';

const { user } = useAuth();

const downloadFile = async (id: string): Promise<any> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/${id}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    responseType: 'blob',
  });

  return res;
};

export const useFile = () => {
  const fileDownloadMutation = useMutation(downloadFile);

  return {
    fileDownloadMutation,
  };
};
