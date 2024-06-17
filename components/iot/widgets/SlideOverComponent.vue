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

const isFreezed = ref(panel.isFreezed ?? false);
const isWarm = ref(panel.isWarmed);
const processForm = reactive({
  carts: panel.carts,
  weight: panel.weight,
  product: panel.product,
});

function onSaveProcess() {
  emit("saveProcess", {
    type: panel.type,
    isWarmed: isWarm.value,
    isFreezed: isFreezed.value,
    carts: processForm.carts,
    weight: processForm.weight,
    product: processForm.product,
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
          <span>CICLO CONGELADO</span>
          <UToggle
            v-model="isFreezed"
            @update:model-value="isWarm ? (isWarm = false) : undefined"
          />
        </div>
        <div class="flex justify-between items-center">
          <span>CICLO HIELO</span>
          <UToggle
            v-model="isWarm"
            @update:model-value="isFreezed ? (isFreezed = false) : undefined"
          />
        </div>
        <br />
        <div class="flex flex-col gap-2">
          <div class="flex justify-between items-center">
            <span>CANTIDAD CARROS</span>
            <UInput v-model="processForm.carts" type="number" />
          </div>
          <div class="flex justify-between items-center">
            <span>CANTIDAD KILOS</span>
            <UInput v-model="processForm.weight" type="number" />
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
      </section>
      <template #footer>
        <UButton color="white" variant="solid" @click="onSaveProcess()">
          Guardar Proceso
        </UButton>
      </template>
    </UCard>
  </USlideover>
</template>
