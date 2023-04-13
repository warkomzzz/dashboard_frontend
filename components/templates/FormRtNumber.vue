<template>
  <div class="flex flex-col gap-4 w-2/5">
    <BaseInput
      id="name"
      v-model="name"
      label="Nombre de Variable"
      placeholder="Ingrese el nombre de la variable"
      class="w-full"
    />
    <BaseInput id="unit" v-model="unit" label="Unidad de medida" />
    <BaseInput
      id="decimals"
      v-model="decimals"
      input-type="number"
      label="Decimales"
      class="w-full"
    />
    <BaseInput
      id="frequency"
      v-model="frequency"
      input-type="number"
      label="Frecuencia de actualizacion"
      class="w-full"
    />
    <BaseInput
      id="min"
      v-model="min"
      input-type="number"
      label="Valor minimo"
      class="w-full"
    />
    <BaseInput
      id="max"
      v-model="max"
      input-type="number"
      label="Valor maximo"
      class="w-full"
    />
    <BaseSelect label="Tamaño de fuente" :data="fontSizes" />
    <BaseSelect label="Color de fuente" :data="fontColors" />
    <BaseSelect label="Tamañp de widget" :data="widgetSizes" />
  </div>
</template>
<script setup>
const name = ref('')
const unit = ref('')
const decimals = ref('')
const frequency = ref('')
const min = ref('')
const max = ref('')

defineEmits(['submit'])
const fontSizes = ref([
  { id: 1, name: 'Pequeño' },
  { id: 2, name: 'Mediano' },
  { id: 3, name: 'Grande' }
])
const fontColors = ref([
  { id: 1, name: 'Rojo' },
  { id: 2, name: 'Verde' },
  { id: 3, name: 'Azul' }
])
const widgetSizes = ref([
  { id: 1, name: 'Pequeño' },
  { id: 2, name: 'Mediano' },
  { id: 3, name: 'Grande' }
])
</script>
