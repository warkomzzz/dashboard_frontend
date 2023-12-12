<script setup lang="ts">
import type { Handler } from 'mitt'
import type { WidgetElement } from '@/interfaces/device'

interface Props {
  config: WidgetElement
}

const props = defineProps<Props>()
const value = ref<number>()

const topic = ref(
  `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`,
)
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`
  },
)

onMounted(async () => {
  eventBus.on(topic.value, updateChart)
  await getUserData()
})

onUnmounted(() => {
  eventBus.off(topic.value)
})

function updateChart(data: any) {
  value.value = +data.value?.toFixed(2)
}

async function getUserData() {
  const params = {
    dId: props.config.selectedDevice?.dId ?? '',
    variable: props.config.variable,
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchSingleData(params)
    value.value = +data.value.toFixed(2)
  }
  catch (error) {}
}
const isOpen = ref(false)

function closeModal() {
  isOpen.value = false
  return isOpen.value
}
function openModal() {
  isOpen.value = true
}
</script>

<template>
  <div class="flex justify-between items-center">
    <span
      class="text-sm text-gray-700 dark:text-gray-300 uppercase truncate cursor-pointer hover:underline"
      @click="openModal"
    >
      {{ props.config.variableFullName }}
    </span>
    <span class="dark:text-gray-400 text-gray-500 text-sm font-bold">
      {{ value ?? '---' }} {{ props.config.unit }}
    </span>
    <SharedModalComponent :is-open="isOpen" :close-modal="closeModal">
      <template #main>
        <IotWidgetsChartsAdminChart :config="props.config" />
      </template>
    </SharedModalComponent>
  </div>
</template>
