<template>
  <CardContainer
    :title="props.config.variableFullName"
    :widget="true"
    class="text-center"
  >
    <template #main>
      <img :src="props.urlStream" />
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue'
interface Props {
  config: {
    variableFullName: string
    variable: string
    selectedDevice: {
      name: string
      dId: string
    }
    variableType: string
    widget: string
    font: string
    width: string
  }
  urlStream: string
}

const props = defineProps<Props>()
</script>
