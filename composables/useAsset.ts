import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { Asset, IForm } from '~~/interfaces/asset'
import { useAssetStore } from '~/stores/assets'

async function getAsset(id: string): Promise<Asset> {
  const { user } = useAuth()
  const response = await $fetch<Asset>(`${config.BASE_URL_API}/assets/${id}`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  })

  return response
}

async function updateAsset(asset: IForm, id: string): Promise<Asset> {
  const { user } = useAuth()
  const response = await $fetch<Asset>(`${config.BASE_URL_API}/assets/${id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: asset,
  })

  return response
}

export function useAsset(id: string) {
  const store = useAssetStore()
  const { asset } = storeToRefs(store)

  const { data, isLoading } = useQuery(['asset'], () => getAsset(id))

  const queryClient = useQueryClient()

  const updateAssetMutation = useMutation(
    (asset: IForm) => updateAsset(asset, id),
    {
      onSuccess: (asset: Asset) => {
        queryClient.invalidateQueries({
          queryKey: ['assets'],
          exact: false,
        })
        queryClient.refetchQueries(['assets'], {
          exact: false,
        })

        queryClient.setQueryData(['asset', asset._id], asset)
      },
    },
  )

  watch(data, (value) => {
    if (value)
      store.setAsset(value!)
  })

  return {
    asset,
    isLoading,
    updateAssetMutation: updateAssetMutation.mutateAsync,
  }
}
