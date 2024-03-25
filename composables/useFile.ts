import { useMutation, useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { File } from '@/interfaces/files'
import { useFileStore } from '~/stores/files'

const { token } = useAuth()
async function getFiles(type: string): Promise<File[]> {
  try {
    const res = await $fetch<File[]>(
      `${config.BASE_URL_API}/files/users/${type}`,
      {
        headers: {
          Authorization: token.value!,
        },
      },
    )

    return res
  }
  catch (error) {
    return []
  }
}

async function downloadFile(id: string): Promise<any> {
  try {
    const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/download/${id}`, {
      headers: {
        Authorization: token.value!,
      },
      responseType: 'blob',
    })
    return res
  }
  catch (error) {
    throw new Error('Error Downloading file')
  }
}

export function useFile(type?: string) {
  const store = useFileStore()
  const { manuals, documents, certifications, plans, respaldos } = storeToRefs(store)

  const { data, isLoading } = useQuery([type], () => getFiles(type!), {
    staleTime: 1000 * 60 * 5,
  })

  watch(
    data,
    (value) => {
      if (type === 'manual')
        store.setManuals(value!)
      if (type === 'document')
        store.setDocuments(value!)
      if (type === 'certification')
        store.setCertifications(value!)
      if (type === 'plan')
        store.setPlans(value!)
      if (type === 'respaldo')
        store.setRespaldos(value!)
    },
    { immediate: true },
  )

  const fileDownloadMutation = useMutation(downloadFile)

  return {
    manuals,
    documents,
    certifications,
    plans,
    respaldos,
    isLoading,
    fileDownloadMutation,
  }
}
