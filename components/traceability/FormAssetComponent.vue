<script setup lang="ts">
import { IconCameraPlus } from '@tabler/icons-vue'
import InputComponentVue from '@/components/shared/InputComponent.vue'
import LabelComponentVue from '@/components/shared/LabelComponent.vue'
import type { IForm } from '~~/interfaces/asset'
import BaseButton from '@/components/shared/BaseButton.vue'
import { useAsset } from '@/composables/useAsset'
import SelectComponent from '../shared/SelectComponent.vue'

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

const form = ref(props.asset)

const { client } = useClient()

const TYPES = [
  { label: 'Seleccionar', value: '0' },
  { label: 'Activo', value: 'asset' },
  { label: 'Componente', value: 'component' },
  { label: 'Planta', value: 'plant' },
]

const STATUS = [
  { label: 'Seleccionar', value: '0' },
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
  assetAddMutation(form.value).then(() => {
    router.push('/trazabilidad-y-gestion-activos')
  })
}


</script>

<template>
  <div class="flex min-h-[calc(100vh-155px)]">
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
        <el-switch v-model="form.enabled" />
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
        <InputComponentVue
          id="name"
          v-model="form.name"
          placeholder="Ingrese el nombre del activo"
          type="text"
          label="Nombre"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponentVue
          id="serial"
          v-model="form.serialNumber"
          placeholder="Numero de serie"
          type="text"
          label="Numero de serie"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponentVue
          id="manufacturer"
          v-model="form.manufacturer"
          placeholder="Fabricante"
          type="text"
          label="Fabricante"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponentVue
          id="model"
          v-model="form.model"
          placeholder="Modelo"
          type="text"
          label="Modelo"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponentVue
          id="provider"
          v-model="form.provider"
          placeholder="Proveedor"
          type="text"
          label="Proveedor"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <div class="flex flex-col">
          <LabelComponentVue for="datePurchase">
            <template #name>
              <span>Fecha de Compra</span>
            </template>
          </LabelComponentVue>
          <el-date-picker
            id="datePurchase"
            v-model="form.purchaseDate"
            type="date"
            placeholder="Fecha de compra"
            size="default"
          />
        </div>
        <div class="flex flex-col">
          <LabelComponentVue for="warranty">
            <template #name>
              <span>Expiración de Garantía</span>
            </template>
          </LabelComponentVue>
          <el-date-picker
            id="warranty"
            v-model="form.warrantyExpiration"
            type="date"
            size="default"
            placeholder="Fecha de expiración"
          />
        </div>
        <InputComponentVue
          id="year"
          v-model="form.year"
          placeholder="Año"
          type="number"
          label="Año"
          form-type="input"
          :required="true"
          class="col-span-2"
        />
        <InputComponentVue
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
          :options="client?.plants"
          prop="_id"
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

        <InputComponentVue
          id="description"
          v-model="form.description"
          placeholder="Escriba una descripción del activo"
          type="text"
          label="Descripcion"
          form-type="textarea"
          :required="true"
          class="col-span-2"
        />
        <InputComponentVue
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
        <InputComponentVue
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
