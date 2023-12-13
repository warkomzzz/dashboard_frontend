import { useMutation, useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { File } from '@/interfaces/files'
import { useFileStore } from '~/stores/files'

async function downloadFile(id: string): Promise<any> {
  const { user } = useAuth()
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/${id}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    responseType: 'blob',
  })

  return res
}
async function downloadFileSupervisor(id: string): Promise<any> {
  const { user } = useAuth()
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/supervisor/${id}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    responseType: 'blob',
  })

  return res
}

async function getManual(): Promise<File[]> {
  const { user } = useAuth()
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/manuals`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  )

  return res
}

async function getDocument(): Promise<File[]> {
  const { user } = useAuth()
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/documents`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  )

  return res
}

async function getPlan(): Promise<File[]> {
  const { user } = useAuth()
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/plans`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return res
}

async function getCertification(): Promise<File[]> {
  const { user } = useAuth()
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/certifications`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  )

  return res
}

async function getRespaldo(): Promise<File[]> {
  const { user } = useAuth()
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/respaldos`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  )

  return res
}

export function useFile() {
  const store = useFileStore()
  const { manuals, documents, certifications, plans, respaldos } = storeToRefs(store)

  const { data: manualFetched, isLoading: manualLoading } = useQuery(['manuals'], () => getManual(), {
    staleTime: 1000 * 60 * 5,
  })

  const { data: documentFetched, isLoading: documentLoading } = useQuery(['documents'], () => getDocument(), {
    staleTime: 1000 * 60 * 5,
  })

  const { data: planFetched, isLoading: planLoading } = useQuery(['plans'], () => getPlan(), {
    staleTime: 1000 * 60 * 5,
  })

  const { data: certificationFetched, isLoading: certificationLoading } = useQuery(['certifications'], () => getCertification(), {
    staleTime: 1000 * 60 * 5,
  })

  const { data: respaldoFetched, isLoading: respaldoLoading } = useQuery(['respaldos'], () => getRespaldo(), {
    staleTime: 1000 * 60 * 5,
  })

  watch(
    manualFetched,
    (value) => {
      store.setManuals(value!)
    },
    { immediate: true },
  )

  watch(
    documentFetched,
    (value) => {
      store.setDocuments(value!)
    },
    { immediate: true },
  )

  watch(
    planFetched,
    (value) => {
      store.setPlans(value!)
    },
    { immediate: true },
  )

  watch(
    certificationFetched,
    (value) => {
      store.setCertifications(value!)
    },
    { immediate: true },
  )

  watch(
    respaldoFetched,
    (value) => {
      store.setRespaldos(value!)
    },
    { immediate: true },
  )

  const fileDownloadMutation = useMutation(downloadFile)
  const fileDownloadSupervisorMutation = useMutation(downloadFileSupervisor)

  return {
    fileDownloadMutation,
    fileDownloadSupervisorMutation,
    manuals,
    manualLoading,
    documents,
    documentLoading,
    certifications,
    certificationLoading,
    plans,
    planLoading,
    respaldos,
    respaldoLoading,
  }
}
