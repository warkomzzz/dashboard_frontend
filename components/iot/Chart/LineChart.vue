<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import {
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import { graphic } from 'echarts'
import type { DataChart } from '@/interfaces/data'

const props = defineProps<Props>()

use([CanvasRenderer, TitleComponent, TooltipComponent, LegendComponent])

interface Props {
  config: {
    selectedDevice?: {
      dId: string
      name: string
      plantId: string
    }
    variable?: string
    variableFullName?: string
    unit?: string
    icon?: string
    font?: string
    decimalPlaces?: number
    demo?: boolean
    fontColor?: string
    inverse?: boolean
  }
  datas: DataChart[]
}

const option = ref<echarts.EChartsOption>({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      snap: true,
    },
    position(pt: any) {
      return [pt[0], '10%']
    },
  },

  grid: {
    left: 40,
    right: 40,
  },
  title: {
    show: false,
  },
  toolbox: {
    feature: {
      dataZoom: {
        yAxisIndex: 'none',
      },
      restore: {
        show: false,
      },
      saveAsImage: {
        title: 'Guardar imagen',
      },
    },
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: props.datas?.map((data: any) => data.x),
  },
  yAxis: {
    type: 'value',
    inverse: props.config.inverse ?? false,
    boundaryGap: [0, '100%'],
  },
  dataZoom: [
    {
      type: 'inside',
      start: 100,
      end: 0,
    },
    {
      start: 10,
      end: 0,
    },
  ],
  series: [
    {
      name: props.config.variableFullName,
      type: 'line',
      symbol: 'none',
      sampling: 'lttb',
      itemStyle: {
        color: props.config.fontColor,
      },
      areaStyle: {

        color: new graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: '#fff',
          },
          {
            offset: 1,
            color: props.config.fontColor ?? '#F56565',
          },
        ]),
      },
      data: props.datas?.map((data: any) => data.y),
    },
  ],
})

watch(
  props,
  () => {
    if (Array.isArray(option.value.series) && option.value.xAxis) {
      option.value.series[0].data = props.datas?.map((data: DataChart) => data.y)
      option.value.xAxis.data = props.datas.map((data: DataChart) => data.x)
    }
  },
  { immediate: true },
)
</script>

<template>
  <VChart class="h-72" :option="option" autoresize />
</template>
