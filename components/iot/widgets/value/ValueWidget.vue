<template>
  <CardContainer
    class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <h1
        class="text-8xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#026688] to-[#f3c675] mb-4"
      >
          {{ value }}
        </h1>
      <span class="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#026688] to-[#f3c675] mb-4">{{ props.config.unit }}</span>
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue'

interface Props {
  config: {
    selectedDevice: {
      dId: string
      name: string
      plantId: string
    }
    variable: string
    variableFullName: string
    icon: string
    font: string
    fontColor: string
    unit: string
    decimalPlaces: number
    demo: boolean
  }
}

const props = defineProps<Props>()
const value = ref(0)

</script>
