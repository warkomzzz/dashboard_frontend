import { useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { Client } from '~~/interfaces/client'
import { useClientStore } from '~/stores/clients'

async function getClient(): Promise<Client> {
  const token = useCookie('token')
  const response = await $fetch<Client>(
    `${config.BASE_URL_API}/clients/supervisor`,
    {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    },
  )

  return response
}

export function useClient() {
  const store = useClientStore()
  const { client } = storeToRefs(store)

  const { data, isLoading } = useQuery(['client'], () => getClient())

  watch(
    data,
    (value) => {
      store.setClient(value!)
    },
    { immediate: true },
  )

  return {
    client,
    isLoading,
  }
}
