<script setup lang="ts">
import type { Handler } from 'mitt'
import CardContainer from '@/components/shared/CardContainer.vue'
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
  value.value = data.value.toFixed(2)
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
  <CardContainer
    class="py-0 h-min flex flex-col items-center justify-center bg-white dark:bg-darkCard"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <h1 class="text-4xl font-semibold text-slate-400 mb-4">
        {{ value ?? '---' }}
      </h1>
      <span class="text-2xl font-semibold text-slate-400 mb-4">{{
        props.config.unit
      }}</span>
    </template>
  </CardContainer>
</template>
