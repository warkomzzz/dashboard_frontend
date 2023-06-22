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
        <div class="flex flex-col gap-2">
          <BaseButton class="px-3 py-2" @click="sendDataOne" :color="colorButtonOne">
            <template #name>
              <span class="text-xs">{{ props.config.textButtonOne }}</span>
            </template>
          </BaseButton>
          <BaseButton class="px-3 py-2" @click="sendDataTwo" :color="colorButtonTwo">
            <template #name>
              <span class="text-xs">{{ props.config.textButtonTwo }}</span>
            </template>
          </BaseButton>
        </div>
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
    textButtonOne: string
    textButtonTwo: string
    fontColorOne: string
    fontColorTwo: string
    messageOne: string
    messageTwo: string
  }
}

const send = ref(false)
const props = defineProps<Props>()
const colorButtonOne = ref('green')
const colorButtonTwo = ref('red')

switch (props.config.fontColorOne) {
  case '#e14dca':
    colorButtonOne.value = 'red'
    break;
  case '#08f0c1':
    colorButtonOne.value = 'green'
    break;
  case '#0a8df0':
    colorButtonOne.value = 'blue'
    break;
  case '#f08a08':
    colorButtonOne.value = 'orange'
    break;
  case '#f0e208':
    colorButtonOne.value = 'yellow'
    break;
  case '#a208f0':
    colorButtonOne.value = 'purple'
    break;
  default:
    break;
}
switch (props.config.fontColorTwo) {
  case '#e14dca':
    colorButtonTwo.value = 'red'
    break;
  case '#08f0c1':
    colorButtonTwo.value = 'green'
    break;
  case '#0a8df0':
    colorButtonTwo.value = 'blue'
    break;
  case '#f08a08':
    colorButtonTwo.value = 'orange'
    break;
  case '#f0e208':
    colorButtonTwo.value = 'yellow'
    break;
  case '#a208f0':
    colorButtonTwo.value = 'purple'
    break;
  default:
    break;
}

const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
)
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
  }
)

onMounted(() => {
  eventBus.on(topic.value, procesAdminReceivedData)
})
onUnmounted(() => {
  eventBus.off(topic.value)
})

const procesAdminReceivedData = (data: Payload) => {
  send.value = data?.value
}


const sendDataOne = () => {
  const toSend = {
    topic: `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/actdata`,
    payload: { value: props.config.messageOne },
  }
  eventBus.emit('mqtt-send', toSend)
}
const sendDataTwo = () => {
  const toSend = {
    topic: `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/actdata`,
    payload: { value: props.config.messageTwo },
  }
  eventBus.emit('mqtt-send', toSend)
}
</script>
