<script setup lang="ts">
import type { IForm } from '~~/interfaces/asset';

definePageMeta({
  middleware: ['authentication'],
});

const route = useRoute();

const { asset } = useAsset(route.params.id as string);

const form = ref<IForm>({
  name: '',
  serialNumber: '',
  manufacturer: '',
  model: '',
  category: '',
  provider: '',
  hours: '',
  location: '',
  status: '',
  enabled: false,
  year: '',
  asset: '',
  description: '',
  notes: '',
  url: '',
  plantName: '',
  purchaseDate: null,
  warrantyExpiration: null,
});

watch(
  asset,
  (value) => {
    if (value) {
      Object.keys(form.value).forEach((key) => {
        form.value[key] = value[key] || form.value[key];
      });
    }
  },
  { immediate: true },
);
</script>

<template>
  <TraceabilityFormAssetComponent
    :id="$route.params.id"
    :asset="form"
    :edit="true"
  />
</template>
