import { storeToRefs } from 'pinia'
import { useQuery } from '@tanstack/vue-query'
import { useAuth } from './useAuth'
import { useFileStore } from '~/stores/files'
import type { File } from '~~/interfaces/files'

const token = useCookie('token')

async function getTraceability(): Promise<File[]> {
  const res = await $fetch<File[]>(
    `${config.BASE_URL_API}/files/users/traceability`,
    {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    },
  )

  return res
}

export function useTraceability() {
  const store = useFileStore()
  const { traceability } = storeToRefs(store)

  const { data, isLoading } = useQuery(
    ['traceability'],
    () => getTraceability(),
    {
      staleTime: 1000 * 60 * 5,
    },
  )

  watch(data, (value) => {
    store.setTraceability(value!)
  })
  return {
    traceability,
    isLoading,
  }
}
