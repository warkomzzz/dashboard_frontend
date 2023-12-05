<script setup lang="ts">
import type { IForm } from '~~/interfaces/asset'
import FormAssetComponent from '@/components/management/FormAssetComponent.vue';

definePageMeta({
  middleware: ['authentication', 'erp'],
})

const route = useRoute()
const router = useRouter()
const { asset, updateAssetMutation } = useAsset(route.params.id as string)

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
})

watch(
  asset,
  (value) => {
    if (value) {
      Object.keys(form.value).forEach((key) => {
        form.value[key] = value[key] || form.value[key]
      })
    }
  },
  { immediate: true }
)

const updateAsset = (asset: IForm) => {
  updateAssetMutation(asset).then(() => {
    router.push('/trazabilidad-y-gestion-activos')
  })
}
</script>

<template>
  <FormAssetComponent
    :id="($route.params.id as string)"
    :asset="form"
    :edit="true"
    @asset="updateAsset"
  />
</template>
