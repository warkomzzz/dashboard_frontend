<script setup lang="ts">
import FormAssetComponent from '~~/components/management/FormAssetComponent.vue';
import type { IForm } from '~~/interfaces/asset';

definePageMeta({
  middleware: ['authentication', 'erp'],
});

const form = ref<IForm>({
  _id: '',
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
  image: {
    asset_id: '',
    public_id: '',
    secure_url: '',
  },
  plantName: '',
  purchaseDate: null,
  warrantyExpiration: null,
});
</script>

<template>
  <FormAssetComponent :asset="form" :edit="false" />
</template>
