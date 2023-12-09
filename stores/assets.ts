import { defineStore } from 'pinia';
import type { Asset } from '~~/interfaces/asset';

export const useAssetStore = defineStore('asset', () => {
  const assets = ref<Asset[]>([]);
  const asset = ref<Asset>();

  return {
    assets,
    asset,

    setAsset(newAsset: Asset) {
      asset.value = newAsset;
    },

    setAssets(newAssets: Asset[]) {
      assets.value = newAssets;
    },
  };
});
