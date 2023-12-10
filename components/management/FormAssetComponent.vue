<script setup lang="ts">
import { IconCameraPlus } from '@tabler/icons-vue'
import flatPickr from 'vue-flatpickr-component'
import {
  BaseButton,
  InputComponent,
  SelectComponent,
  SwitchComponent,
} from '@/components/shared'
import LabelComponentVue from '@/components/shared/LabelComponent.vue'
import type { IForm } from '~~/interfaces/asset'
import 'flatpickr/dist/flatpickr.css'
import 'flatpickr/dist/l10n/es.js'

interface Props {
  asset: IForm
  edit: boolean
  id?: string
}

interface Emits {
  (e: 'asset', asset: any): void
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()
const { $toast } = useNuxtApp()
const form = ref(props.asset)
const fileInput = ref<HTMLInputElement | null>(null)

const { client } = useClient()

const TYPES = [
  { label: 'Activo', value: 'asset' },
  { label: 'Componente', value: 'component' },
  { label: 'Planta', value: 'plant' },
]

const STATUS = [
  { label: 'Activo', value: 'active' },
  { label: 'Mantenimiento', value: 'maintenence' },
  { label: 'Inactivo', value: 'inactive' },
]

const { assets, assetAddMutation, uploadImageMutation } = useAssets()

const filteredAsset = computed(() => {
  return assets.value?.filter(
    asset =>
      asset.location === form.value.location && asset.category === 'asset',
  )
})

async function addAsset() {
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

    await assetAddMutation.mutateAsync(form.value)

    $toast({
      // Como poner un emoji con el teclado en mac
      text: '✔ Activo agregado exitosamente',
      duration: 3000,
      gravity: 'top',
      position: 'right',
      style: {
        background: 'linear-gradient(to right, #00b09b, #96c93d)',
        borderRadius: '8px',
      },
      stopOnFocus: true,

    })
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

async function uploadImage(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file)
    await uploadImageMutation({ file, id: form.value._id, assetId: form.value.image.asset_id })
}
</script>

<template>
  <div class="flex min-h-[calc(100vh-140px)]">
    <section v-if="props.edit" class="p-4 pl-0 border-r-2 text-primary text-sm text-center">
      <!-- Cambiar o agregar Foto de activo -->
      <div class="relative mb-2">
        <!-- image of no photo -->
        <NuxtImg
          provider="cloudinary"
          :src="form.image.public_id ? form.image.public_id : '/f_auto,q_auto/scvm8qdkso8snhajjhsz'"
          loading="eager"
          alt="Foto de activo"
          width="150"
          height="150"
          class="rounded-full object-cover"
        />
        <div class="absolute right-0 bottom-0">
          <div
            class="relative w-[50px] h-[50px] rounded-full border flex justify-center items-center overflow-hidden shadow-md bg-darkCard hover:bg-slate-700"
          >
            <input
              ref="fileInput"
              type="file"
              class="absolute w-full h-full opacity-0 cursor-pointer"
              @change="uploadImage"
            >
            <IconCameraPlus class="text-white cursor-pointer" />
          </div>
        </div>
      </div>
      <span class="text-xs">Fuera de servicio: {{ form.enabled ? 'No' : 'Si' }}</span>
      <div class="flex items-center justify-center gap-4">
        <span class="text-center block">Habilitado</span>
        <SwitchComponent
          v-model="form.enabled"
          :dark-mode="false"
          size="sm"
          color-on="bg-green-500"
          color-off="bg-red-500"
        />
      </div>
    </section>
    <section class="flex-1">
      <div class="flex flex-col p-4 pb-0">
        <SelectComponent
          v-model="form.category"
          :options="TYPES"
          prop="value"
          label="Categoría"
          placeholder="Seleccione el tipo de activo"
          name="label"
        />
      </div>
      <div
        v-if="form.category === 'asset' || form.category === 'component'"
        class="grid grid-cols-4 gap-4 p-4"
      >
        <InputComponent
          id="name"
          v-model="form.name"
          placeholder="Ingrese el nombre del activo"
          type="text"
          label="Nombre"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponent
          id="serial"
          v-model="form.serialNumber"
          placeholder="Numero de serie"
          type="text"
          label="Numero de serie"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponent
          id="manufacturer"
          v-model="form.manufacturer"
          placeholder="Fabricante"
          type="text"
          label="Fabricante"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponent
          id="model"
          v-model="form.model"
          placeholder="Modelo"
          type="text"
          label="Modelo"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponent
          id="provider"
          v-model="form.provider"
          placeholder="Proveedor"
          type="text"
          label="Proveedor"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <div class="flex flex-col gap-2">
          <LabelComponentVue for="datePurchase">
            <template #name>
              <span>Fecha de Compra</span>
            </template>
          </LabelComponentVue>
          <flat-pickr
            id="datePurchase"
            v-model="form.purchaseDate"
            class="text-primary dark:text-white text-sm bg-white dark:bg-gray-700 shadow-md border-none rounded-md p-2 h-auto w-full text-center"
            :config="{
              locale: 'es',
              altInput: true,
              disableMobile: true,
            }"
            :placeholder="['Fecha de compra']"
          />
        </div>
        <div class="flex flex-col gap-2">
          <LabelComponentVue for="warranty">
            <template #name>
              <span>Expiración de Garantía</span>
            </template>
          </LabelComponentVue>
          <flat-pickr
            id="warranty"
            v-model="form.warrantyExpiration"
            class="text-primary dark:text-white text-sm bg-white dark:bg-gray-700 shadow-md border-none rounded-md p-2 h-auto w-full text-center"
            :config="{
              locale: 'es',
              altInput: true,
              disableMobile: true,
            }"
            :placeholder="['Fecha de expiración']"
          />
        </div>
        <InputComponent
          id="year"
          v-model="form.year"
          placeholder="Año"
          type="number"
          label="Año"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponent
          id="hours"
          v-model="form.hours"
          placeholder="Horas de uso promedio diario"
          type="number"
          label="Horas de uso promedio diario"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <SelectComponent
          v-model="form.location"
          :options="client?.plants ?? []"
          prop="id"
          label="Ubicacion"
          name="name"
          placeholder="Seleccione la ubicacion del activo"
          class="col-span-2"
        />
        <SelectComponent
          v-model="form.status"
          :options="STATUS"
          prop="value"
          label="Estado"
          name="label"
          placeholder="Seleccione el estado del activo"
          class="col-span-2"
        />
        <SelectComponent
          v-if="form.category === 'component'"
          v-model="form.asset"
          :options="filteredAsset"
          prop="_id"
          label="Activo"
          name="name"
          placeholder="Seleccione el activo"
          class="col-span-4"
        />

        <InputComponent
          id="description"
          v-model="form.description"
          placeholder="Escriba una descripción del activo"
          type="text"
          label="Descripcion"
          form-type="textarea"
          :required="true"
          class="col-span-2"
        />
        <InputComponent
          id="observations"
          v-model="form.notes"
          placeholder="Escriba las observaciones"
          type="text"
          label="Observaciones"
          form-type="textarea"
          :required="true"
          class="col-span-2"
        />
      </div>
      <div v-if="form.category === 'plant'" class="p-4">
        <InputComponent
          id="plant"
          v-model="form.plantName"
          placeholder="Nombre de planta"
          label="Nombre de planta"
          :required="true"
          type="text"
          form-type="input"
        />
      </div>
      <div class="flex justify-end p-4 gap-2">
        <BaseButton
          v-if="!props.edit"
          color="blue"
          :disabled="!form.category ? true : false"
          @click="addAsset"
        >
          <template #name>
            <span>Guardar</span>
          </template>
        </BaseButton>
        <BaseButton
          v-if="props.edit"
          color="blue"
          :disabled="!form.category ? true : false"
          @click="emits('asset', form)"
        >
          <template #name>
            <span>Actualizar</span>
          </template>
        </BaseButton>
        <BaseButton @click="$router.back()">
          <template #name>
            <span>Cancelar</span>
          </template>
        </BaseButton>
      </div>
    </section>
  </div>
</template>
