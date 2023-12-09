<script setup lang="ts">
import type { IForm } from '~~/interfaces/asset'
import FormAssetComponent from '@/components/management/FormAssetComponent.vue'

definePageMeta({
  middleware: ['authentication', 'erp'],
})

const route = useRoute()
const router = useRouter()
const { asset, updateAssetMutation } = useAsset(route.params.id as string)
const { $toast } = useNuxtApp()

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
  { immediate: true },
)

function updateAsset(asset: IForm) {
  if (form.value.description === '' || form.value.notes === '' || form.value.category === '' || form.value.location === '' || form.value.status === '' || form.value.name === '' || form.value.serialNumber === '' || form.value.manufacturer === '' || form.value.model === '' || form.value.provider === '' || form.value.year === '' || form.value.hours === '' || form.value.description === '' || form.value.notes === '') {
    $toast({
      text: 'Debe llenar todos los campos',
      duration: 3000,
      gravity: 'top',
      position: 'center',
      close: true,
      style: {
        color: '#fff',
        borderRadius: '10px',
        background: 'linear-gradient(to right, #ff5f6d, #ffc371',
      },
      stopOnFocus: true,
    })
    return
  }
  updateAssetMutation(asset).then(() => {
    router.push('/trazabilidad-y-gestion-activos')
  })
}
</script>

<template>
  <FormAssetComponent
    :id="$route.params.id as string"
    :asset="form"
    :edit="true"
    @asset="updateAsset"
  />
</template>
