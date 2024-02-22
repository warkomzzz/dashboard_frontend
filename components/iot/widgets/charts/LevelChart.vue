<script setup lang="ts">
import { use } from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { GridComponent } from 'echarts/components'
import { SVGRenderer } from 'echarts/renderers'
import type { ComposeOption } from 'echarts/core'
import type { BarSeriesOption } from 'echarts/charts'
import type { GridComponentOption } from 'echarts/components'
import * as echarts from 'echarts'
import VChart from 'vue-echarts'
import CardContainer from '@/components/shared/CardContainer.vue'
import type { WidgetElement } from '@/interfaces/device'

const props = defineProps<Props>()

use([GridComponent, BarChart, SVGRenderer])

type EChartsOption = ComposeOption<GridComponentOption | BarSeriesOption>

interface Props {
  config: WidgetElement
}

const topic = ref(
  `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`,
)
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`
  },
)

const valueLevel = ref<number>(0)

onMounted(async () => {
  eventBus.on(topic.value, updateChart)
  await getUserData()
})

onUnmounted(() => {
  eventBus.off(topic.value)
})

const options = ref<EChartsOption>()

watchEffect(() => {
  options.value = {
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
        data: [valueLevel.value?.toFixed(2)],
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
            { offset: 1, color: props.config.fontColor ?? '' },
          ]),
        },
      },
    ],
  }
})

async function updateChart(data: any) {
  valueLevel.value = data.value ? +data?.value.toFixed(2) : 0
}

async function getUserData() {
  const params = {
    dId: props.config.selectedDevice?.dId ?? '',
    variable: props.config.variable,
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchSingleData(params)
    valueLevel.value = +data.value?.toFixed(2)
  }
  catch (error) {}
}
</script>

<template>
  <CardContainer
    class="items-center bg-white dark:bg-darkCard"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <VChart class="h-52 w-48" :option="options" autoresize />
    </template>
  </CardContainer>
</template>
