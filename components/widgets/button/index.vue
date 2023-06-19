<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <CardContainer
    :title="props.config.variableFullName"
    :widget="true"
    class="h-min"
  >
    <template #main>
      <div class="flex justify-between items-center">
        <IconTemperature
          v-if="props.config.icon === 'temperature'"
          class="w-8 h-8"
          :color="[send ? props.config.fontColor : '#67748E']"
        />
        <IconSunHigh
          v-if="props.config.icon === 'sun'"
          class="w-8 h-8"
          :color="[send ? props.config.fontColor : '#67748E']"
        />
        <IconWindmillFilled
          v-if="props.config.icon === 'windmill'"
          class="w-8 h-8"
          :color="[send ? props.config.fontColor : '#67748E']"
        />
        <IconRipple
          v-if="props.config.icon === 'ripple'"
          class="w-8 h-8"
          :color="[send ? props.config.fontColor : '#67748E']"
        />
        <IconDropletFilled
          v-if="props.config.icon === 'droplet'"
          class="w-8 h-8"
          :color="[send ? props.config.fontColor : '#67748E']"
        />
        <IconCloudRain
          v-if="props.config.icon === 'cloudrain'"
          class="w-8 h-8"
          :color="[send ? props.config.fontColor : '#67748E']"
        />
        <BaseButton class="px-3 py-2" @click="sendData" :color="colorButton">
          <template #name>
            <span class="text-xs">{{ props.config.textButton }}</span>
          </template>
        </BaseButton>
      </div>
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import {
  IconTemperature,
  IconSunHigh,
  IconWindmillFilled,
  IconRipple,
  IconDropletFilled,
  IconCloudRain,
} from '@tabler/icons-vue'
import eventBus from '~~/utils/eventBus'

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
    textButton: string
    fontColor: string
    message: string
  }
}
const send = ref(false)
const props = defineProps<Props>()
const colorButton = ref('blue')

switch (props.config.fontColor) {
  case '#e14dca':
    colorButton.value = 'red'
    break;
  case '#08f0c1':
    colorButton.value = 'green'
    break;
  case '#0a8df0':
    colorButton.value = 'blue'
    break;
  case '#f08a08':
    colorButton.value = 'orange'
    break;
  case '#f0e208':
    colorButton.value = 'yellow'
    break;
  case '#a208f0':
    colorButton.value = 'purple'
    break;
  default:
    break;
}


const sendData = () => {
  send.value = true
  setTimeout(() => {
    send.value = false
  }, 500)

  const toSend = {
    topic: `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/actdata`,
    payload: { value: props.config.message },
  }
  eventBus.emit('mqtt-send', toSend)
}
</script>
