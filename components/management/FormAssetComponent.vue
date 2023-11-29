<script setup lang="ts">
import { IconCameraPlus } from '@tabler/icons-vue'
import {InputComponent, SelectComponent, BaseButton, SwitchComponent } from '@/components/shared'
import LabelComponentVue from '@/components/shared/LabelComponent.vue'
import type { IForm } from '~~/interfaces/asset'
import flatPickr from 'vue-flatpickr-component'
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

const { $toast } = useNuxtApp()

const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const form = ref(props.asset)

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

const { assets, assetAddMutation } = useAssets()

const router = useRouter()

const filteredAsset = computed(() => {
  return assets.value?.filter(
    (asset) =>
      asset.location === form.value.location && asset.category === 'asset',
  )
})

const addAsset = () => {
  assetAddMutation.mutateAsync(form.value).then(() => {
    $toast({
      text: 'Activo agregado exitosamente',
      duration: 3000,
      gravity: 'top',
      position: 'right',
      style: {
        background: 'linear-gradient(to right, #00b09b, #96c93d)',
        borderRadius: '8px',
      },
      stopOnFocus: true,
    })
  }).catch(() => {
    $toast({
      text: 'Error al agregar el activo',
      duration: 3000,
      gravity: 'top',
      position: 'right',
      style: {
        background: 'linear-gradient(to right, #ff5f6d, #ffc371',
      },
      stopOnFocus: true,
    })
  })
}


</script>

<template>
  <div class="flex min-h-[calc(100vh-140px)]">
    <section class="p-4 border-r-2 text-primary text-sm text-center">
      <!--Cambiar o agregar Foto de activo -->
      <div class="relative">
        <!-- image of no photo -->
        <img src="https://via.placeholder.com/150" alt="No photo" />
        <button class="rounded-full border-2 p-2 absolute bottom-0 right-0">
          <IconCameraPlus />
        </button>
      </div>
      <span class="text-xs"
        >Fuera de servicio: {{ form.enabled ? 'No' : 'Si' }}</span
      >
      <div class="flex items-center justify-center gap-4">
        <span class="text-center block">Habilitado</span>
        <SwitchComponent :dark-mode="false" v-model="form.enabled" size="sm" color-on="bg-green-500" color-off="bg-red-500"/>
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
            disableMobile: true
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
            disableMobile: true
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
