import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import type { Asset, IForm } from '~~/interfaces/asset';
import { useAssetStore } from '~/stores/assets';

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
    body: asset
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

const uploadImage = async ({ file, id, assetId }: { file: any; id: string; assetId: string }): Promise<Asset> => {

  const formData = new FormData();
  formData.append('image', file);
  formData.append('id', id);
  formData.append('assetId', assetId);

  const response = await $fetch<Asset>(`${config.BASE_URL_API}/assets/upload-image`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
      contentType: 'multipart/form-data',
    },
    method: 'POST',
    body: formData,
  })

  return response;
}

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

      queryClient.setQueryData(['asset', asset._id], asset);
    },
  });

  const uploadImageMutation = useMutation(uploadImage,
    {
      onSuccess: (asset: Asset) => {
        queryClient.invalidateQueries({
          queryKey: ['assets'],
          exact: false,
        });
        queryClient.refetchQueries(['assets'], {
          exact: false,
        });

        queryClient.setQueryData(['asset', asset._id], asset);
      },
    },
  );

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
    assetAddMutation,
    deleteAssetMutation: deleteAssetMutation.mutateAsync,
    uploadImageMutation: uploadImageMutation.mutateAsync,
  };
};
