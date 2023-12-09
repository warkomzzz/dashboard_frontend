<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import * as echarts from 'echarts'

import type { EChartsOption } from 'echarts'
import {
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import type { Handler } from 'mitt'
import CardContainer from '@/components/shared/CardContainer.vue'

const props = defineProps<Props>()

use([
  CanvasRenderer,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  MarkLineComponent,
  GridComponent,
  BarChart,
])

interface Props {
  config: {
    selectedDevice: {
      dId: string
      name: string
      plantId: string
    }
    variable: string
    variableFullName: string
    unit: string
    decimalPlaces: number
    demo: boolean
    yAxismin: number
    yAxismax: number
    fontColor: string
  }
}

const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`,
)
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
  },
)

onMounted(async () => {
  eventBus.on(topic.value, updateChart)
  await getUserData()
})

onUnmounted(() => {
  eventBus.off(topic.value)
})

const updateChart: Handler = (value: any) => {
  option.value.series[0].data[0] = value.value?.toFixed(2)
}

async function getUserData() {
  const params = {
    dId: props.config.selectedDevice.dId,
    variable: props.config.variable,
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchSingleData(params)
    option.value.series[0].data[0] = data.value?.toFixed(2)
  }
  catch (error) {
    console.log('Reconectando...')
  }
}

const option = ref<EChartsOption>({
  xAxis: {
    type: 'category',
    show: false,
  },
  yAxis: {
    type: 'value',
    max: props.config.yAxismax,
    show: true,
  },
  grid: {
    top: 20,
    bottom: 20,
    left: 30,
    right: 0,
  },
  series: [
    {
      data: [0],
      type: 'bar',
      label: {
        show: true,
        position: 'top',
        color: props.config.fontColor,
        formatter: (params: any) => {
          return `${params.value} ${props.config.unit}`
        },
      },
      showBackground: true,
      itemStyle: {

        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#ffe' },
          { offset: 1, color: props.config.fontColor },
        ]),
      },
    },
  ],
})
</script>

<template>
  <CardContainer
    class="items-center"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <VChart class="h-52 w-48" :option="option" autoresize />
    </template>
  </CardContainer>
</template>
