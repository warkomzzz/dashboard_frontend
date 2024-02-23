<script setup lang="ts">
import type { Handler } from 'mitt'
import eventBus from '~~/utils/eventBus'
import type { WidgetElement } from '@/interfaces/device'

interface Props {
  config: WidgetElement
}

const props = defineProps<Props>()
const token = useCookie('token')
const topic = `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`
const value = ref(false)
const handleEvent: Handler = (data: any) => {
  value.value = data?.value
}

onMounted(async () => {
  eventBus.on(topic, handleEvent)
  await getState(props.config.selectedDevice?.dId ?? '', props.config.variable as string)
})
onUnmounted(() => {
  eventBus.off(topic)
})
async function getState(dId: string, variable: string) {
  const state = await $fetch<{ value: number }>(
    `${config.BASE_URL_API}/datas/users/state?dId=${dId}&variable=${variable}`,
    {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    },
  )
  value.value = state?.value === 1
}
</script>

<template>
  <div class="flex justify-between items-center">
    <span class="text-sm text-gray-700 dark:text-gray-300 uppercase">
      {{ props.config.variableFullName }}
    </span>
    <UIcon
      name="material-symbols:circle"
      class="w-6 h-6"
      :color="value && props.config.fontColor ? props.config.fontColor : '#67748E'"
    />
  </div>
</template>
