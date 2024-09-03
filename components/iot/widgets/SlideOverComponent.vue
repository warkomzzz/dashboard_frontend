<script setup lang="ts">
import type { PanelProcess } from '~/interfaces/device'

interface Props {
  panel: PanelProcess
}
const { panel } = defineProps<Props>()
const emit = defineEmits<{
  saveProcess: [panel: PanelProcess]
  closeSlideOver: [isClosed: boolean]
}>()

const productOptions = [
  {
    label: 'FILETE',
    value: 'Filete',
  },
  {
    label: 'ENTERO',
    value: 'Entero',
  },
  {
    label: 'FILETE Y ENTERO',
    value: 'Filete y Entero',
  },
  {
    label: 'SUBPRODUCTO',
    value: 'Subproducto',
  },
]

const conservationOptions = [
  {
    label: 'FRESCO',
    value: 'Fresco',
  },
  {
    label: 'CONGELADO',
    value: 'Congelado',
  },
]

const isFreezed = ref(panel.isFreezed ?? false)
const isWarm = ref(panel.isWarmed)
const isLoadingTunnel = ref(panel.isLoadingTunnel ?? false)
const isUnloadingTunnel = ref(panel.isUnloadingTunnel ?? false)
const processForm = reactive({
  carts: panel.carts,
  weight: panel.weight,
  product: panel.product,
  conservation: panel.conservation,
})
const frigorificoForm = reactive({
  criticalPoint: panel.criticalPoint,
})

let oldCarts = 0
let oldWeight = 0
let oldProduct = ''
let oldConservation = ''
let numbersOverwritten = false
let optionsOverwritten = false

function onSaveProcess() {
  emit('saveProcess', {
    type: panel.type,
    isWarmed: isWarm.value,
    isFreezed: isFreezed.value,
    isLoadingTunnel: isLoadingTunnel.value,
    isUnloadingTunnel: isUnloadingTunnel.value,
    carts: processForm.carts,
    weight: processForm.weight,
    product: processForm.product,
    conservation: processForm.conservation,
    criticalPoint: frigorificoForm.criticalPoint,
  })

  emit('closeSlideOver', false)
}

function isInactive() {
  return !isFreezed.value && !isWarm.value && !isLoadingTunnel.value && !isUnloadingTunnel.value
}

function handleStatus() {
  if (!isFreezed.value) {
    if (processForm.carts !== 0)
      oldCarts = processForm.carts
    if (processForm.weight !== 0)
      oldWeight = processForm.weight
    processForm.carts = 0
    processForm.weight = 0
    numbersOverwritten = true
  }
  else if (numbersOverwritten) {
    processForm.carts = oldCarts
    processForm.weight = oldWeight
    numbersOverwritten = false
  }
  if (isInactive()) {
    oldProduct = processForm.product
    oldConservation = processForm.conservation
    processForm.product = ''
    processForm.conservation = ''
    optionsOverwritten = true
  }
  else if (optionsOverwritten) {
    processForm.product = oldProduct
    processForm.conservation = oldConservation
    optionsOverwritten = false
  }
}
</script>

<template>
  <USlideover>
    <UCard
      class="flex flex-col flex-1"
      :ui="{
        body: { base: 'flex-1' },
        ring: '',
        divide: 'divide-y divide-gray-100 dark:divide-gray-800',
      }"
    >
      <template #header>
        <UButton
          color="gray"
          variant="ghost"
          size="sm"
          icon="i-heroicons-solid-x-mark"
          class="flex absolute end-5 top-4 z-10"
          square
          padded
          @click="() => emit('closeSlideOver', false)"
        />
        <h1>{{ panel.type }}</h1>
      </template>

      <section v-if="panel.type.includes('TUNEL')">
        <div class="flex justify-between items-center">
          <span>CICLO CARGA TÚNEL</span>
          <UToggle
            v-model="isLoadingTunnel"
            @update:model-value="isFreezed = false; isWarm = false; isUnloadingTunnel = false; handleStatus()"
          />
        </div>
        <div class="flex justify-between items-center">
          <span>CICLO OPERACIÓN</span>
          <UToggle
            v-model="isFreezed"
            @update:model-value="isWarm = false; isLoadingTunnel = false; isUnloadingTunnel = false; handleStatus()"
          />
        </div>
        <div class="flex justify-between items-center">
          <span>CICLO DESCARGA TÚNEL</span>
          <UToggle
            v-model="isUnloadingTunnel"
            @update:model-value="isFreezed = false; isWarm = false; isLoadingTunnel = false; handleStatus()"
          />
        </div>
        <div class="flex justify-between items-center">
          <span>CICLO DESHIELO</span>
          <UToggle
            v-model="isWarm"
            @update:model-value="isFreezed = false; isLoadingTunnel = false; isUnloadingTunnel = false; handleStatus()"
          />
        </div>
        <br>
        <div class="flex flex-col gap-2">
          <div class="flex justify-between items-center">
            <span>CANTIDAD CARROS</span>
            <UInput v-if="isFreezed" v-model="processForm.carts" type="number" />
            <UInput v-else v-model="processForm.carts" type="number" disabled />
          </div>
          <div class="flex justify-between items-center">
            <span>CANTIDAD KILOS</span>
            <UInput v-if="isFreezed" v-model="processForm.weight" type="number" />
            <UInput v-else v-model="processForm.weight" type="number" disabled />
          </div>
        </div>
        <br>
        <div>
          <h4 class="text-center">
            PRODUCTO
          </h4>
          <div>
            <URadioGroup
              v-if="isInactive()"
              v-model="processForm.product"
              :options="productOptions"
              disabled
            />
            <URadioGroup
              v-else
              v-model="processForm.product"
              :options="productOptions"
            />
          </div>
        </div>
        <br>
        <div>
          <h4 class="text-center">
            CONSERVACIÓN
          </h4>
          <div>
            <URadioGroup
              v-if="isInactive()"
              v-model="processForm.conservation"
              :options="conservationOptions"
              disabled
            />
            <URadioGroup
              v-else
              v-model="processForm.conservation"
              :options="conservationOptions"
            />
          </div>
        </div>
      </section>
      <section v-else-if="panel.type.includes('CAMARA FRIGORIFICO')">
        <div class="flex justify-between items-center">
          <span>PUNTO CRÍTICO</span>
          <UInput v-model="frigorificoForm.criticalPoint" type="number" />
        </div>
      </section>
      <template #footer>
        <UButton color="white" variant="solid" @click="onSaveProcess()">
          Guardar Proceso
        </UButton>
      </template>
    </UCard>
  </USlideover>
</template>
