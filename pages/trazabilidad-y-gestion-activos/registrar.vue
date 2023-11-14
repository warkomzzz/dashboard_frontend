<script setup lang="ts">
import FormAssetComponent from '~~/components/traceability/FormAssetComponent.vue';
import type { IForm } from '~~/interfaces/asset';

definePageMeta({
  middleware: ['authentication'],
});

const form = ref<IForm>({
  name: '',
  serialNumber: '',
  manufacturer: '',
  model: '',
  category: 'asset',
  provider: '',
  hours: '',
  location: '',
  status: 'active',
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

</script>

<template>
  <FormAssetComponent :asset="form" :edit="false" />
</template>
