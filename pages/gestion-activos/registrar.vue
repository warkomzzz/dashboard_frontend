<script setup lang="ts">
import FormAssetComponent from '~~/components/management/FormAssetComponent.vue'
import type { IForm } from '~~/interfaces/asset'

definePageMeta({
  middleware: ['auth', 'erp'],
})

const form = ref<IForm>({
  id: '',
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
})
</script>

<template>
  <div class="flex flex-col gap-10 justify-between items-center">
    <UButton
      variant="solid"
      color="white"
      class="flex items-center self-start mt-2 gap-2"
      icon="i-heroicons-solid-arrow-left"
      @click="$router.back()"
    >
      Volver
    </UButton>
    <FormAssetComponent :asset="form" :edit="false" />
  </div>
</template>
