import { useMutation, useQuery } from '@tanstack/vue-query';
import { File } from '@/interfaces/files';
import { useFileStore } from '~~/store/files';
import { storeToRefs } from 'pinia';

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
const downloadFileSupervisor = async (id: string): Promise<any> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/supervisor/${id}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    responseType: 'blob',
  });

  return res;
};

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

const getPresentation = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/presentations`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return res;
};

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

const getPlan = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/plans`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  });

  return res;
};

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



export const useFile = () => {
  const store = useFileStore();
  const { manuals, documents, certifications, plans, respaldos, presentations } = storeToRefs(store);

  const { data: manualFetched } = useQuery(['manuals'], () => getManual(), {
    staleTime: 1000 * 60 * 5,
  });

  const { data: documentFetched } = useQuery(['documents'], () => getDocument(), {
    staleTime: 1000 * 60 * 5,
  });

  const { data: planFetched } = useQuery(['plans'], () => getPlan(), {
    staleTime: 1000 * 60 * 5,
  });

  const { data: certificationFetched } = useQuery(['certifications'], () => getCertification(), {
    staleTime: 1000 * 60 * 5,
  });

  const { data: respaldoFetched } = useQuery(['respaldos'], () => getRespaldo(), {
    staleTime: 1000 * 60 * 5,
  });

  const { data: presentationFetched } = useQuery(['presentations'], () => getPresentation(), {
    staleTime: 1000 * 60 * 5,
  });

  watch(
    manualFetched,
    (value) => {
      store.setManuals(value!);
    },
    { immediate: true },
  );

  watch(
    documentFetched,
    (value) => {
      store.setDocuments(value!);
    },
    { immediate: true },
  );

  watch(
    planFetched,
    (value) => {
      store.setPlans(value!);
    },
    { immediate: true },
  );

  watch(
    certificationFetched,
    (value) => {
      store.setCertifications(value!);
    },
    { immediate: true },
  );

  watch(
    respaldoFetched,
    (value) => {
      store.setRespaldos(value!);
    },
    { immediate: true },
  );

  watch(
    presentationFetched,
    (value) => {
      store.setPresentations(value!);
    },
    { immediate: true },
  );

  const fileDownloadMutation = useMutation(downloadFile);
  const fileDownloadSupervisorMutation = useMutation(downloadFileSupervisor);

  return {
    fileDownloadMutation,
    fileDownloadSupervisorMutation,
    manuals,
    documents,
    certifications,
    plans,
    respaldos,
    presentations,
  };
};
