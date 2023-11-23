import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import type { Asset, IForm } from '~~/interfaces/asset';
import { useAssetStore } from '~~/store/assets';

const { user } = useAuth();

const getAssets = async (): Promise<Asset[]> => {
  const response = await $fetch<Asset[]>(`${config.BASE_URL_API}/assets`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  });

  return response
};

const addAssets = async (asset: IForm): Promise<Asset> => {
  const response = await $fetch<Asset>(`${config.BASE_URL_API}/assets`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    body: asset,
  });
  return response;
};

const deleteAsset = async (id: string): Promise<Asset> => {
  const response = await $fetch<Asset>(`${config.BASE_URL_API}/assets/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
  });

  return response;
};

export const useAssets = () => {
  const store = useAssetStore();
  const { assets } = storeToRefs(store);

  const { data, isLoading } = useQuery(['assets'], () => getAssets(), {
    staleTime: 1000 * 60 * 5,
  });

  const queryClient = useQueryClient();

  const assetAddMutation = useMutation((asset: IForm) => addAssets(asset), {
    onSuccess: (asset: Asset) => {
      queryClient.invalidateQueries({
        queryKey: ['assets'],
        exact: false,
      });
      queryClient.refetchQueries(['assets'], {
        exact: false,
      });

      queryClient.setQueryData(['assets', asset._id], asset);
    },
  });

  const deleteAssetMutation = useMutation((id: string) => deleteAsset(id), {
    onSuccess: (asset: Asset) => {
      queryClient.invalidateQueries({
        queryKey: ['assets'],
        exact: false,
      });
      queryClient.refetchQueries(['assets'], {
        exact: false,
      });
      queryClient.removeQueries(['asset', asset._id]);
    },
  });

  watch(
    () => data.value,
    (value) => {
      store.setAssets(value!);
    },
    { immediate: true },
  );

  return {
    assets,
    isLoading,
    assetAddMutation: assetAddMutation.mutateAsync,
    deleteAssetMutation: deleteAssetMutation.mutateAsync,
  };
};
