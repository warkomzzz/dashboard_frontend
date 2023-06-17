<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <CardContainer
    :title="`${config.selectedDevice.name} - ${config.variableFullName}`"
    class="h-min"
  >
    <template #main>
      <div class="flex justify-between items-center">
        <IconTemperature
          v-if="config.icon === 'temperature'"
          class="w-8 h-8"
          :color="[send ? config.fontColor : '#67748E']"
        />
        <IconSunHigh
          v-if="config.icon === 'sun'"
          class="w-8 h-8"
          :color="[send ? config.fontColor : '#67748E']"
        />
        <IconWindmillFilled
          v-if="config.icon === 'windmill'"
          class="w-8 h-8"
          :color="[send ? config.fontColor : '#67748E']"
        />
        <IconRipple
          v-if="config.icon === 'ripple'"
          class="w-8 h-8"
          :color="[send ? config.fontColor : '#67748E']"
        />
        <IconDropletFilled
          v-if="config.icon === 'droplet'"
          class="w-8 h-8"
          :color="[send ? config.fontColor : '#67748E']"
        />
        <IconCloudRain
          v-if="config.icon === 'cloudrain'"
          class="w-8 h-8"
          :color="[send ? config.fontColor : '#67748E']"
        />
        <BaseButton class="px-3 py-2" @click="sendData">
          <template #name>
            <span class="text-xs">{{ config.textButton }}</span>
          </template>
        </BaseButton>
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
const send = ref(false)
const props = defineProps({
  config: {
    type: Object,
    default: () => {},
  },
})

const { config } = toRefs(props)
const sendData = () => {
  send.value = true
  setTimeout(() => {
    send.value = false
  }, 500)

  const toSend = {
    topic: `${config.value.selectedDevice.plantId}/${config.value.selectedDevice.dId}/${config.value.variable}/actdata`,
    payload: { value: config.value.message },
  }
  eventBus.emit('mqtt-send', toSend)
}
</script>
