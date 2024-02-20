<script setup lang="ts">
import { use } from 'echarts/core'

import VChart from 'vue-echarts'

import { GaugeChart } from 'echarts/charts'
import { TooltipComponent } from 'echarts/components'
import { SVGRenderer } from 'echarts/renderers'
import type { ComposeOption } from 'echarts/core'
import type { GaugeSeriesOption } from 'echarts/charts'
import type { TooltipComponentOption } from 'echarts/components'
import type { WidgetElement } from '@/interfaces/device'
import CardContainer from '~~/components/shared/CardContainer.vue'

const props = defineProps<Props>()

use([TooltipComponent, GaugeChart, SVGRenderer])

type EChartsOption = ComposeOption<TooltipComponentOption | GaugeSeriesOption>

interface Props {
  config: WidgetElement
}

const valueGauge = ref<number>(0)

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

const options = ref<EChartsOption>()

watchEffect(() => {
  options.value = {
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
            value: valueGauge.value,
          },
        ],
        min: props.config.yAxismin,
        max: props.config.yAxismax,
        splitNumber: 5,
      },
    ] as GaugeSeriesOption,
  }
})

function updateChart(value: any) {
  if (options.value && Array.isArray(options.value.series))
    valueGauge.value = value.value.toFixed(2)
}

async function getUserData() {
  const params = {
    dId: props.config.selectedDevice?.dId ?? '',
    variable: props.config.variable ?? '',
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchSingleData(params)
    if (Array.isArray(options.value && options.value.series))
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
      <VChart class="h-44 w-44" :option="options" />
      <span
        class="dark:text-gray-300 text-gray-500 font-semibold absolute bottom-3 text-sm"
      >
        {{ valueGauge ?? '---' }} {{ props.config.unit }}
      </span>
    </template>
  </CardContainer>
</template>
