<template>
  <CardContainer
    :title="`${config.selectedDevice.name} - ${config.variableFullName}`"
    class="h-min"
  >
    <template #main>
      <div>
        <IconTemperature
          v-if="config.icon === 'temperature'"
          class="w-8 h-8"
          :color="[value ? config.fontColor : '#67748E']"
        />
        <IconSunHigh
          v-if="config.icon === 'sun'"
          class="w-8 h-8"
          :color="[value ? config.fontColor : '#67748E']"
        />
        <IconWindmillFilled
          v-if="config.icon === 'windmill'"
          class="w-8 h-8"
          :color="[value ? config.fontColor : '#67748E']"
        />
        <IconRipple
          v-if="config.icon === 'ripple'"
          class="w-8 h-8"
          :color="[value ? config.fontColor : '#67748E']"
        />
        <IconDropletFilled
          v-if="config.icon === 'droplet'"
          class="w-8 h-8"
          :color="[value ? config.fontColor : '#67748E']"
        />
        <IconCloudRain
          v-if="config.icon === 'cloudrain'"
          class="w-8 h-8"
          :color="[value ? config.fontColor : '#67748E']"
        />
      </div>
    </template>
  </CardContainer>
</template>

<script setup>
import {
  IconTemperature,
  IconSunHigh,
  IconWindmillFilled,
  IconRipple,
  IconDropletFilled,
  IconCloudRain,
} from '@tabler/icons-vue'
import eventBus from '~~/utils/eventBus'

const props = defineProps({
  config: {
    type: Object,
    default: () => {},
  },
})
const { config } = toRefs(props)
const topic = `${config.value.selectedDevice.plantId}/${config.value.selectedDevice.dId}/${config.value.variable}/sdata`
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
