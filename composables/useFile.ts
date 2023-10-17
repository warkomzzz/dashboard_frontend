import { useMutation } from '@tanstack/vue-query';
import { File } from '@/interfaces/files';
import { useManual } from '@/composables/useManual';
import { useCertification } from '@/composables/useCertification';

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
  const { manuals } = useManual();
  const { certifications } = useCertification();
  const { respaldos } = useRespaldo();
  const { documents } = useDocument();
  const { plans } = usePlan();

  const files = computed(() => {
    return [
      ...manuals.value,
      ...certifications.value,
      ...respaldos.value,
      ...documents.value,
      ...plans.value,
    ];
  });

  const fileDownloadMutation = useMutation(downloadFile);

  return {
    fileDownloadMutation,
    files,
  };
};
