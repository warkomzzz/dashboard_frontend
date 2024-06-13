<script setup lang="ts">
import type { IForm } from '~~/interfaces/asset'
import FormAssetComponent from '@/components/management/FormAssetComponent.vue'

definePageMeta({
  middleware: ['auth', 'erp'],
})

const route = useRoute()
const router = useRouter()
const { asset, updateAssetMutation } = useAsset(route.params.id as string)

const form = reactive<IForm>({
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

watch(() => asset.value, (value) => {
  form.name = value?.name || ''
  form.serialNumber = value?.serialNumber || ''
  form.manufacturer = value?.manufacturer || ''
  form.model = value?.model || ''
  form.category = value?.category || ''
  form.provider = value?.provider || ''
  form.hours = value?.usedHours.toString() || ''
  form.location = value?.location || ''
  form.status = value?.status || ''
  form.enabled = value?.isActive || false
  form.year = value?.year || ''
  form.asset = value?.asset || ''
  form.description = value?.description || ''
  form.notes = value?.notes || ''
  form.image = value?.image || {
    asset_id: '',
    public_id: '',
    secure_url: '',
  }
  form.plantName = value?.plantName as string || ''
  form.purchaseDate = value?.purchaseDate ? new Date(value?.purchaseDate) : null
  form.warrantyExpiration = value?.warrantyExpiration ? new Date(value?.warrantyExpiration) : null
}, { immediate: true })

async function updateAsset(asset: IForm) {
  try {
    if (!form.category)
      throw new Error('Debe seleccionar una categoria')
    if (!form.name)
      throw new Error('Debe ingresar un nombre')
    if (!form.serialNumber)
      throw new Error('Debe ingresar un numero de serie')
    if (!form.manufacturer)
      throw new Error('Debe ingresar un fabricante')
    if (!form.model)
      throw new Error('Debe ingresar un modelo')
    if (!form.provider)
      throw new Error('Debe ingresar un proveedor')
    if (!form.purchaseDate)
      throw new Error('Debe ingresar una fecha de compra')
    if (!form.warrantyExpiration)
      throw new Error('Debe ingresar una fecha de expiracion')
    if (!form.year)
      throw new Error('Debe ingresar un año')
    if (!form.hours)
      throw new Error('Debe ingresar las horas de uso promedio diario')
    if (!form.location)
      throw new Error('Debe seleccionar una ubicacion')
    if (!form.status)
      throw new Error('Debe seleccionar un estado')
    if (!form.description)
      throw new Error('Debe ingresar una descripcion')
    if (!form.notes)
      throw new Error('Debe ingresar una observacion')

    await updateAssetMutation(asset)
    console.log(asset)
    router.push('/gestion-activos')
  }
  catch (error: any) {
    console.log(error)
  }
}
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
    <FormAssetComponent
      :id="$route.params.id as string"
      :asset="form"
      :edit="true"
      @asset="updateAsset"
    />
  </div>
</template>
