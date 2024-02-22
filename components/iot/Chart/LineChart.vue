<script setup lang="ts">
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  DataZoomComponent,
  GridComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent,
} from 'echarts/components'
import { SVGRenderer } from 'echarts/renderers'
import type { ComposeOption } from 'echarts/core'
import type { LineSeriesOption } from 'echarts/charts'
import type {
  DataZoomComponentOption,
  GridComponentOption,
  TitleComponentOption,
  ToolboxComponentOption,
  TooltipComponentOption,
} from 'echarts/components'
import VChart from 'vue-echarts'
import type { WidgetElement } from '../../../interfaces/device'
import type { DataChart } from '@/interfaces/data'

const props = defineProps<Props>()

use([
  TooltipComponent,
  TitleComponent,
  ToolboxComponent,
  GridComponent,
  DataZoomComponent,
  LineChart,
  SVGRenderer,
])

type EChartsOption = ComposeOption<
  | TooltipComponentOption
  | TitleComponentOption
  | ToolboxComponentOption
  | GridComponentOption
  | DataZoomComponentOption
  | LineSeriesOption
>
interface Props {
  config: WidgetElement
  datas: DataChart[]
}
const option = ref<EChartsOption>()
watchEffect(() => {
  option.value = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        snap: true,
      },
      position(pos: any, params: any, el: any, elRect: any, size: any) {
        // locate in cursor
        const obj: any = { top: 10 }
        obj[['left', 'right'][+(pos[0] < size.viewSize[0] / 2)]] = 30
        return obj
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
      data: props.datas.map((data: any) => data.x),
    },
    yAxis: {
      type: 'value',
      inverse: props.config.isInverted ?? false,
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
        name: props.config.variableFullName ?? '',
        type: 'line',
        symbol: 'none',
        sampling: 'lttb',
        itemStyle: {
          color: props.config.fontColor ?? '#f08a08',
        },
        data: props.datas.map((data: any) => +data.y),
      },
    ],
  }
})
</script>

<template>
  <VChart class="h-72" :option="option" autoresize />
</template>
