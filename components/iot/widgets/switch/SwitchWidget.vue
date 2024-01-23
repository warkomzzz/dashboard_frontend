<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue'
import type { WidgetElement } from '@/interfaces/device'

interface Props {
  config: WidgetElement
}

const props = defineProps<Props>()

const send = ref(false)
const loading = ref(false)
const power = ref(false)
const { user } = useAuth()

const topic = ref(
  `${user.value.userData.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`,
)
watch(
  () => props.config,
  () => {
    topic.value = `${user.value.userData.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`
  },
)

onMounted(async () => {
  eventBus.on(topic.value, procesAdminReceivedData)
  await getState(props.config.selectedDevice?.dId ?? '', props.config.variable as string)
})
onUnmounted(() => {
  eventBus.off(topic.value)
})

function procesAdminReceivedData(data: any) {
  send.value = data?.value
  power.value = data?.value
  loading.value = false
}

async function getState(dId: string, variable: string) {
  const state = await $fetch<{ value: number }>(
    `${config.BASE_URL_API}/datas/users/state?dId=${dId}&variable=${variable}`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  )
  power.value = state?.value === 1
  send.value = state?.value === 1
}

function sendValue() {
  loading.value = true
  const data = {
    topic: `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/actdata`,
    payload: {
      value: send.value.toString(),
    },
  }
  eventBus.emit('mqtt-send', data)
}
</script>

<template>
  <CardContainer
    :title="props.config.variableFullName"
    :widget="true"
    class="h-min items-center py-1 bg-white dark:bg-darkCard"
  >
    <template #main>
      <div class="flex justify-between px-4 items-center w-full">
        <UIcon
          name="material-symbols:circle"
          class="w-6 h-6"
          :color="
            send && props.config.fontColorEnable && props.config.fontColorDisable
              ? props.config.fontColorEnable || '#08f0c1'
              : props.config.fontColorDisable || '#67748E'
          "
        />
        <UToggle v-model="power" :disabled="loading" :class="loading ? 'cursor-wait' : ''" color="green" @update:model-value="sendValue()" />
      </div>
    </template>
  </CardContainer>
</template>
