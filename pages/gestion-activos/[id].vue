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

async function updateAsset(asset: IForm) {
  try {
    if (!form.value.category)
      throw new Error('Debe seleccionar una categoria')
    if (!form.value.name)
      throw new Error('Debe ingresar un nombre')
    if (!form.value.serialNumber)
      throw new Error('Debe ingresar un numero de serie')
    if (!form.value.manufacturer)
      throw new Error('Debe ingresar un fabricante')
    if (!form.value.model)
      throw new Error('Debe ingresar un modelo')
    if (!form.value.provider)
      throw new Error('Debe ingresar un proveedor')
    if (!form.value.purchaseDate)
      throw new Error('Debe ingresar una fecha de compra')
    if (!form.value.warrantyExpiration)
      throw new Error('Debe ingresar una fecha de expiracion')
    if (!form.value.year)
      throw new Error('Debe ingresar un año')
    if (!form.value.hours)
      throw new Error('Debe ingresar las horas de uso promedio diario')
    if (!form.value.location)
      throw new Error('Debe seleccionar una ubicacion')
    if (!form.value.status)
      throw new Error('Debe seleccionar un estado')
    if (!form.value.description)
      throw new Error('Debe ingresar una descripcion')
    if (!form.value.notes)
      throw new Error('Debe ingresar una observacion')

    await updateAssetMutation(asset)
    $toast({
      text: '✔️ Activo actualizado correctamente',
      duration: 3000,
      gravity: 'top',
      position: 'center',
      close: true,
      style: {
        color: '#fff',
        borderRadius: '10px',
        background: 'linear-gradient(to right, #00b09b, #96c93d)',
      },
      stopOnFocus: true,
    })
    router.push('/gestion-activos')
  }
  catch (error: any) {
    $toast({
      text: `⚠️ ${error.message}`,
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
  }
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
