<script setup lang="ts">
import type { WidgetElement } from '@/interfaces/device'

interface Props {
  config: WidgetElement
}

const props = defineProps<Props>()
const value = ref<number>()
const isOpen = ref(false)

const topic = computed(() => `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`)



onMounted(async () => {
  eventBus.on('*', (typeTopic: string, data: any) => {
    if (typeTopic !== topic.value) return
    value.value = +data.value?.toFixed(2)
  })
  await getUserData()
})

onUnmounted(() => {
  eventBus.off('*')
})

async function updateChart(eventTopic: string, data: any) {

}


async function getUserData() {
  const params = {
    dId: props.config.selectedDevice?.dId ?? '',
    variable: props.config.variable as string,
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchSingleData(params)
    value.value = +data.value.toFixed(2)
  }
  catch (error) {}
}

</script>

<template>
  <div class="flex justify-between items-center">
    <span
      class="text-sm text-gray-700 dark:text-gray-300 uppercase truncate cursor-pointer hover:underline"
      @click="isOpen = true"
    >
      {{ props.config.variableFullName }}
    </span>
    <span class="dark:text-gray-400 text-gray-500 text-sm font-bold">
      {{ value ?? '---' }} {{ props.config.unit }}
    </span>
    <UModal v-if="isOpen" v-model="isOpen">
        <IotWidgetsChartsAdminChart :config="props.config" class="w-full" />
    </UModal>
  </div>
</template>
