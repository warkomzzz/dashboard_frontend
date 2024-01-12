<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { GaugeChart } from 'echarts/charts'
import {
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import type { EChartsOption, GaugeSeriesOption } from 'echarts'
import CardContainer from '~~/components/shared/CardContainer.vue'
import type { WidgetElement } from '@/interfaces/device'

const props = defineProps<Props>()

use([
  CanvasRenderer,
  GaugeChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
])

interface Props {
  config: WidgetElement
}

const valueGauge = ref<number>()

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

const option = ref<EChartsOption>({
  color: [props.config.fontColor ?? '', '#ccc'],
  tooltip: {
    formatter: `{a} <br/>{c}${props.config.unit}`,
  },
  series: [
    {
      name: props.config.variableFullName,
      type: 'gauge',
      progress: {
        show: true,
      },
      detail: {
        show: false,
      },
      axisLabel: {
        distance: 15,
        color: '#6b7280',
      },
      data: [
        {
          value: null,
        },
      ],
      min: props.config.yAxismin,
      max: props.config.yAxismax,
      splitNumber: 5,
    },
  ] as GaugeSeriesOption,
})

function updateChart(value: any) {
  if (Array.isArray(option.value.series)) {
    option.value.series[0].data[0].value = value.value.toFixed(2)
    valueGauge.value = value.value.toFixed(2)
  }
}

async function getUserData() {
  const params = {
    dId: props.config.selectedDevice?.dId ?? '',
    variable: props.config.variable ?? '',
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchSingleData(params)
    if (Array.isArray(option.value.series))
      option.value.series[0].data[0].value = data.value.toFixed(2)
    valueGauge.value = +data.value.toFixed(2)
  }
  catch (error) {}
}
</script>

<template>
  <CardContainer
    class="items-center relative bg-white dark:bg-darkCard"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <VChart class="h-44 w-44" :option="option" />
      <span
        class="dark:text-gray-300 text-gray-500 font-semibold absolute bottom-3 text-sm"
      >
        {{ valueGauge ?? '---' }} {{ props.config.unit }}
      </span>
    </template>
  </CardContainer>
</template>
