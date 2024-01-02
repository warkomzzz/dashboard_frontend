<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { HeatmapChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import type { GridComponentOption } from 'echarts'
import CardContainer from '~~/components/shared/CardContainer.vue'
import type { WidgetElement } from '@/interfaces/device'

const props = defineProps<Props>()

use([
  CanvasRenderer,
  HeatmapChart,
  TitleComponent,
  VisualMapComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
])

interface Props {
  widget: WidgetElement
}

const data = [].map((item) => {
  return [item[1], item[0], item[2] || '-']
})

const variables = ref(props.widget.array?.map(item => item.variableFullName))

const topics = ref(props.widget.array?.map(item => `${props.widget.selectedDevice?.plantId}/${props.widget.selectedDevice?.dId}/${item.variable}/sdata`))

watch(() => props.widget, () => {
  if (props.widget.array) {
    variables.value = props.widget.array.map(item => item.variableFullName)
    topics.value = props.widget.array.map(item => `${props.widget.selectedDevice?.plantId}/${props.widget.selectedDevice?.dId}/${item.variable}/sdata`)
  }
})

onMounted(async () => {
  for (let i = 0; i < topics.value!.length; i++) {
    eventBus.on(topics.value[i], updateChart)
    const value = await getUserData()
    option.series[0].data.push([+props.widget.array[i].x, +props.widget.array[i].y, value])
  }
})
onUnmounted(() => {
  topics.value?.forEach((topic) => {
    eventBus.off(topic)
  })
})

async function getUserData() {
  const params = {
    dId: props.widget.selectedDevice?.dId ?? '',
    variable: props.widget.variable,
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchSingleData(params)
    return data.value
  }
  catch (error) {}
}

const days = [
  'Saturday',
  'Friday',
]

const option = {
  tooltip: {
    position: 'top',
  },

  grid: {
    height: '50%',
    top: '10%',
  },
  xAxis: {
    type: 'category',
    data: variables,
    splitArea: {
      show: true,
    },
  },
  yAxis: {
    type: 'category',
    data: days,
    splitArea: {
      show: true,
    },
  },
  visualMap: {
    min: 0,
    max: 20,
    calculable: true,
    orient: 'horizontal',
    left: 'center',
    bottom: '15%',
  },
  series: [
    {
      name: 'Punch Card',
      type: 'heatmap',
      data,
      label: {
        show: true,
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
  ],
}
const optionTwo = {
  tooltip: {
    position: 'top',
  },
  grid: {
    height: '50%',
    top: '10%',
  },
  xAxis: {
    type: 'category',
    data: ['S1', 'S2'],
    splitArea: {
      show: true,
    },
  },
  yAxis: {
    type: 'category',
    data: ['Precamara'],
    splitArea: {
      show: true,
    },
  },
  visualMap: {
    min: 0,
    max: 10,
    calculable: true,
    orient: 'horizontal',
    left: 'center',
    bottom: '15%',
  },
  series: [
    {
      name: 'Punch Card',
      type: 'heatmap',
      data,
      label: {
        show: true,
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
  ],
}
</script>

<template>
  <CardContainer class="items-center relative" title="`Mapa de Calor`">
    <template #main>
      <VChart class="w-[500px] h-[500px]" :option="option" />
      <VChart class="w-[500px] h-[500px]" :option="optionTwo" />
    </template>
  </CardContainer>
</template>
