<script setup lang="ts">
import type { PanelProcess } from "~/interfaces/device";

interface Props {
  panel: PanelProcess;
}
const { panel } = defineProps<Props>();
const emit = defineEmits<{
  saveProcess: [panel: PanelProcess];
  closeSlideOver: [isClosed: boolean];
}>();

const productOptions = [
  {
    label: "FILETE",
    value: "filete",
  },
  {
    label: "ENTERO",
    value: "entero",
  },
  {
    label: "FILETE Y ENTERO",
    value: "filete y entero",
  },
  {
    label: "SUBPRODUCTO",
    value: "subproducto",
  },
];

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

const isFreezed = ref(panel.isFreezed ?? false);
const isWarm = ref(panel.isWarmed);
const isLoadingTunnel = ref(panel.isLoadingTunnel ?? false)
const isUnloadingTunnel = ref(panel.isUnloadingTunnel ?? false)
const processForm = reactive({
  carts: panel.carts,
  weight: panel.weight,
  product: panel.product,
  conservation: panel.conservation,
});

function onSaveProcess() {
  emit("saveProcess", {
    type: panel.type,
    isWarmed: isWarm.value,
    isFreezed: isFreezed.value,
    isLoadingTunnel: isLoadingTunnel.value,
    isUnloadingTunnel: isUnloadingTunnel.value,
    carts: processForm.carts,
    weight: processForm.weight,
    product: processForm.product,
    conservation: processForm.conservation,
  });

  emit("closeSlideOver", false);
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

      <section>
        <div class="flex justify-between items-center">
          <span>CICLO CARGA TÚNEL</span>
          <UToggle
            v-model="isLoadingTunnel"
            @update:model-value="isFreezed = false, isWarm = false, isUnloadingTunnel = false"
          />
        </div>
        <div class="flex justify-between items-center">
          <span>CICLO OPERACIÓN</span>
          <UToggle
            v-model="isFreezed"
            @update:model-value="isWarm = false, isLoadingTunnel = false, isUnloadingTunnel = false"
          />
        </div>
        <div class="flex justify-between items-center">
          <span>CICLO DESCARGA TÚNEL</span>
          <UToggle
            v-model="isUnloadingTunnel"
            @update:model-value="isFreezed = false, isWarm = false, isLoadingTunnel = false"
          />
        </div>
        <div class="flex justify-between items-center">
          <span>CICLO DESHIELO</span>
          <UToggle
            v-model="isWarm"
            @update:model-value="isFreezed = false, isLoadingTunnel = false, isUnloadingTunnel = false"
          />
        </div>
        <br />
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
        <br />
        <div>
          <h4 class="text-center">PRODUCTO</h4>
          <div>
            <URadioGroup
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
              v-model="processForm.conservation"
              :options="conservationOptions"
            />
          </div>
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
