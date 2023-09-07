import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { useFileStore } from '@/store/files'
import { File } from '@/interfaces/files'

const { user } = useAuth()
const getManual = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/manuals`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return res
}
const getDocument = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/documents`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return res
}
const getRespaldo = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/respaldos`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return res
}
const getPlan = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/plans`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return res
}
const getCertification = async (): Promise<File[]> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/certifications`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return res
}

const downloadFile = async (id: string): Promise<any> => {
  const res = await $fetch<File[]>(`${config.BASE_URL_API}/files/users/${id}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    responseType: 'blob',
  })

  return res
}

export const useFile = () => {
  const store = useFileStore()
  const { manuals, respaldos, plans, documents, certifications } =
    storeToRefs(store)

  const getManuals = useQuery(['manuals'], () => getManual(), {
    staleTime: 1000 * 60 * 5,
  })
  const getDocuments = useQuery(['documents'], () => getDocument(), {
    staleTime: 1000 * 60 * 5,
  })
  const getRespaldos = useQuery(['respaldos'], () => getRespaldo(), {
    staleTime: 1000 * 60 * 5,
  })
  const getPlans = useQuery(['plans'], () => getPlan(), {
    staleTime: 1000 * 60 * 5,
  })
  const getCertifications = useQuery(
    ['certifications'],
    () => getCertification(),
    {
      staleTime: 1000 * 60 * 5,
    }
  )
  const fileDownloadMutation = useMutation(downloadFile)

  watch(getManuals.data, (manual) => {
    store.setManuals(manual!)
  })
  watch(getDocuments.data, (document) => {
    store.setDocuments(document!)
  })
  watch(getRespaldos.data, (respaldo) => {
    store.setRespaldos(respaldo!)
  })
  watch(getPlans.data, (plan) => {
    store.setPlans(plan!)
  })
  watch(getCertifications.data, (certificate) => {
    store.setCertifications(certificate!)
  })

  return {
    manuals,
    documents,
    plans,
    respaldos,
    certifications,
    fileDownloadMutation,
  }
}
