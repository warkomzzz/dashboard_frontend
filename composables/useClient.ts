import { useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { Client } from '~~/interfaces/client'
import { useClientStore } from '~/stores/clients'

async function getClient(): Promise<Client> {
  try {
    const { token } = useAuth()
    const response = await $fetch<Client>(
      `${config.BASE_URL_API}/clients/supervisor`,
      {
        headers: {
          Authorization: token.value!,
        },
      },
    )

    return response
  }
  catch (error) {
    return {} as Client
  }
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
