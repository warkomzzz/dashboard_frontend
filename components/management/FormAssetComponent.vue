<script setup lang="ts">
import type { FormError } from '@nuxt/ui/dist/runtime/types'
import type { IForm } from '~~/interfaces/asset'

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
const toast = useToast()
const stateAsset = reactive<IForm>(props.asset)
const fileInput = ref<HTMLInputElement | null>(null)

const labelPurchase = computed(() => stateAsset?.purchaseDate?.toLocaleDateString('es-CL', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }),
)

const labelWarranty = computed(() => stateAsset?.warrantyExpiration?.toLocaleDateString('es-CL', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }),
)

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

const ENABLED = [
  { label: 'Habilitado', value: true },
  { label: 'Deshabilitado', value: false },
]

const { assets, assetAddMutation, uploadImageMutation } = useAssets()

const filteredAsset = computed(() => {
  return assets.value?.filter(
    asset =>
      asset.location === stateAsset.location && asset.category === 'asset',
  )
})

/* async function uploadImage(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file)
    await uploadImageMutation({ file, id: stateAsset._id, assetId: stateAsset.image.asset_id })
} */

async function addAsset() {
  try {
    await assetAddMutation.mutateAsync(stateAsset)
    toast.add({
      title: 'Activo agregado exitosamente',
      description: 'El activo se ha agregado exitosamente',
      icon: 'i-heroicons-check-circle-20-solid',
      color: 'green',
      timeout: 3000,
    })
    stateAsset.name = ''
    stateAsset.serialNumber = ''
    stateAsset.manufacturer = ''
    stateAsset.model = ''
    stateAsset.category = ''
    stateAsset.provider = ''
    stateAsset.hours = ''
    stateAsset.location = ''
    stateAsset.status = ''
    stateAsset.enabled = false
    stateAsset.year = ''
    stateAsset.asset = ''
    stateAsset.description = ''
    stateAsset.notes = ''

  }
  catch (error: any) {
    toast.add({
      title: 'Error al agregar el activo',
      description: error.message,
      icon: 'i-heroicons-information-circle-20-solid',
      color: 'red',
      timeout: 3000,
    })
  }
}

function validate(state: IForm): FormError[] {
  const errors: FormError[] = []
  if (!state.category)
    errors.push({ path: 'category', message: 'Seleccione una categoria' })
  if (state.category !== 'plant' && !state.name)
    errors.push({ path: 'name', message: 'Ingrese el nombre del activo' })
  if (state.category !== 'plant' && !state.serialNumber)
    errors.push({ path: 'serialNumber', message: 'Ingrese el numero de serie' })
  if (state.category !== 'plant' && !state.manufacturer)
    errors.push({ path: 'manufacturer', message: 'Ingrese el fabricante' })
  if (state.category !== 'plant' && !state.model)
    errors.push({ path: 'model', message: 'Ingrese el modelo' })
  if (state.category !== 'plant' && !state.provider)
    errors.push({ path: 'provider', message: 'Ingrese el proveedor' })
  if (state.category !== 'plant' && !state.purchaseDate)
    errors.push({ path: 'purchaseDate', message: 'Ingrese la fecha de compra' })
  if (state.category !== 'plant' && !state.warrantyExpiration)
    errors.push({ path: 'warrantyExpiration', message: 'Ingrese la fecha de expiración de garantía' })
  if (state.category !== 'plant' && !state.year)
    errors.push({ path: 'year', message: 'Ingrese el año' })
  if (state.category !== 'plant' && !state.hours)
    errors.push({ path: 'hours', message: 'Ingrese las horas de uso promedio diario' })
  if (state.category !== 'plant' && !state.location)
    errors.push({ path: 'location', message: 'Seleccione la ubicacion del activo' })
  if (state.category !== 'plant' && !state.status)
    errors.push({ path: 'status', message: 'Seleccione el estado del activo' })
  if (state.category !== 'plant' && !state.enabled)
    errors.push({ path: 'enabled', message: 'Seleccione si esta habilitado' })
  if (state.category !== 'plant' && !state.description)
    errors.push({ path: 'description', message: 'Ingrese la descripción del activo' })
  if (state.category !== 'plant' && !state.notes)
    errors.push({ path: 'notes', message: 'Ingrese las observaciones' })
  if (state.category === 'component' && !state.asset)
    errors.push({ path: 'asset', message: 'Seleccione el activo' })
  if (state.category === 'plant' && !state.plantName)
    errors.push({ path: 'plantName', message: 'Ingrese el nombre de la planta' })

  return errors
}
</script>

<template>
  <UCard >
    <template #header>
      <h2 class="text-xl font-semibold text-darkContent">
        {{ props.edit ? 'Editar activo' : 'Agregar activo' }}
      </h2>
    </template>
    <!-- <section v-if="props.edit" class="p-4 pl-0 border-r-2 text-primary text-sm text-center">
      <div class="relative mb-2">
        <NuxtImg
          provider="cloudinary"
          :src="stateAsset.image.public_id ? stateAsset.image.public_id : '/f_auto,q_auto/scvm8qdkso8snhajjhsz'"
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
      <span class="text-xs">Fuera de servicio: {{ stateAsset.enabled ? 'No' : 'Si' }}</span>
      <div class="flex items-center justify-center gap-4">
        <span class="text-center block">Habilitado</span>
        <UToggle
          v-model="stateAsset.enabled"
          color="green"
        />
      </div>
    </section> -->
    <section class="flex-1">
      <div class="flex flex-col p-4 pb-0">
        <USelect
          v-model="stateAsset.category"
          :options="TYPES"
          prop="value"
          label="Categoría"
          placeholder="Seleccione el tipo de activo"
          name="label"
        />
      </div>
      <UForm
        :state="stateAsset"
        :validate="validate"
        class="grid grid-cols-4 gap-4 p-4"
        @submit="props.edit ? emits('asset', stateAsset) : addAsset()"
      >
        <UFormGroup v-if="stateAsset.category && stateAsset.category !== 'plant'" name="name" label="Nombre" required class="col-span-2">
          <UInput
            v-model="stateAsset.name"
            placeholder="Ingrese el nombre del activo"
            required
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant'" name="serial" label="Numero de serie" required class="col-span-2">
          <UInput
            v-model="stateAsset.serialNumber"
            placeholder="Numero de serie"
            required
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant'" name="manufacturer" label="Fabricante" required class="col-span-2">
          <UInput
            v-model="stateAsset.manufacturer"
            placeholder="Fabricante"
            required
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant'" name="model" label="Modelo" required class="col-span-2">
          <UInput
            v-model="stateAsset.model"
            placeholder="Modelo"
            required
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant'" name="provider" label="Proveedor" required class="col-span-2">
          <UInput
            v-model="stateAsset.provider"
            placeholder="Proveedor"
            required
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant'" name="datePurchase" label="Fecha de Compra" required class="col-span-1">
          <UPopover :popper="{ placement: 'bottom' }">
            <UButton icon="i-heroicons-calendar-days-20-solid" color="white" :label="labelPurchase" />

            <template #panel>
              <VDatePicker
                v-model="stateAsset.purchaseDate"
                trim-weeks
                :first-day-of-week="2"
              />
            </template>
          </UPopover>
        </UFormGroup>

        <UFormGroup v-if="stateAsset.category !== 'plant'" name="dateWarranty" label="Expiración de Garantía" required class="col-span-1">
          <UPopover :popper="{ placement: 'bottom' }">
            <UButton icon="i-heroicons-calendar-days-20-solid" color="white" :label="labelWarranty" />

            <template #panel>
              <VDatePicker
                v-model="stateAsset.warrantyExpiration"
                trim-weeks
                :first-day-of-week="2"
              />
            </template>
          </UPopover>
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant'" name="year" label="Año" required class="col-span-2">
          <UInput
            v-model="stateAsset.year"
            placeholder="Año"
            required
          />
        </UFormGroup>

        <UFormGroup v-if="stateAsset.category !== 'plant'" name="hours" label="Horas de uso promedio diario" required class="col-span-2">
          <UInput
            v-model="stateAsset.hours"
            placeholder="Horas de uso promedio diario"
            required
          />
        </UFormGroup>

        <UFormGroup v-if="stateAsset.category !== 'plant'" name="location" label="Ubicacion" required class="col-span-2">
          <USelect
            v-model="stateAsset.location"
            :options="client?.plants ?? []"
            option-attribute="name"
            value-attribute="id"
            label="Ubicacion"
            placeholder="Seleccione la ubicacion del activo"
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant'" name="status" label="Estado" required class="col-span-2">
          <USelect
            v-model="stateAsset.status"
            :options="STATUS"
            option-attribute="label"
            value-attribute="value"
            label="Estado"
            placeholder="Seleccione el estado del activo"
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant'" name="enabled" label="Habilitado" required class="col-span-2">
          <USelect
            v-model="stateAsset.enabled"
            :options="ENABLED"
            option-attribute="label"
            value-attribute="value"
            label="Estado"
            placeholder="Seleccione si esta habilitado"
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category !== 'plant' && stateAsset.category === 'component'" name="asset" label="Activo" required class="col-span-4">
          <USelect
            v-model="stateAsset.asset"
            :options="filteredAsset"
            option-attribute="name"
            value-attribute="id"
            label="Activo"
            placeholder="Seleccione el activo"
          />
        </UFormGroup>

        <UFormGroup v-if="stateAsset.category !== 'plant'" name="description" label="Descripción" required class="col-span-2">
          <UTextarea
            v-model="stateAsset.description"
            placeholder="Escriba una descripción del activo"
            required
          />
        </UFormGroup>

        <UFormGroup v-if="stateAsset.category !== 'plant'" name="observations" label="Observaciones" required class="col-span-2">
          <UTextarea
            v-model="stateAsset.notes"
            placeholder="Escriba las observaciones"
            required
          />
        </UFormGroup>
        <UFormGroup v-if="stateAsset.category === 'plant'" name="plant" required label="Planta">
          <UInput
            v-model="stateAsset.plantName"
            placeholder="Nombre de planta"
            required
          />
        </UFormGroup>
        <div class="col-span-4 flex w-full justify-center gap-4">
          <UButton v-if="!props.edit" color="blue" variant="solid" type="submit" :disabled="!stateAsset.category ? true : false">
            Guardar
          </UButton>
          <UButton v-if="props.edit" color="blue" variant="solid" type="submit">
            Actualizar
          </UButton>
          <UButton @click="$router.back()">
            Cancelar
          </UButton>
        </div>
      </UForm>
    </section>
  </UCard>
</template>
