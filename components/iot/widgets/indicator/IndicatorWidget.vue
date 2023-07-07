<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue'
import eventBus from '~~/utils/eventBus'
import IconComponent from '@/components/iot/IconComponent.vue'

interface Props {
  config: {
    selectedDevice: {
      name: string
      plantId: string
      dId: string
    }
    variable: string
    variableFullName: string
    widget: string
    icon: string
    font: string
    fontColor: string
  }
}

const props = defineProps<Props>()

const topic = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
const value = ref(false)
const handleEvent = (event) => {
  value.value = event
}

onMounted(() => {
  eventBus.on(topic, handleEvent)
})
onUnmounted(() => {
  eventBus.off(topic)
})
</script>

<template>
  <CardContainer
    :title="props.config.variableFullName"
    :widget="true"
    class="h-min"
  >
    <template #main>
      <IconComponent
        :icon="props.config.icon"
        size="40"
        :color="props.config.fontColor"
      />
    </template>
  </CardContainer>
</template>
