<template>
  <CardContainer
class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${props.config.variableFullName}`">
    <template #main>
  <v-chart class="h-80 w-[300px]" :option="option" autoresize />
  </template>
  </CardContainer>
</template>

<script setup lang="ts">
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { PictorialBarChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  MarkLineComponent,
} from 'echarts/components';
import VChart from 'vue-echarts';
import { Handler } from 'mitt';
import CardContainer from '@/components/shared/CardContainer.vue';

use([
  CanvasRenderer,
  PictorialBarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  MarkLineComponent,
  GridComponent,
]);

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
    demo: boolean,
    yAxismin: number,
    yAxismax: number,
    fontColor: string,
  }
}

const props = defineProps<Props>()

const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
)
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
  }
)

onMounted(async () => {
  eventBus.on(topic.value, updateChart)
  await getUserData()
})

onUnmounted(() => {
  eventBus.off(topic.value)
})

const updateChart: Handler = (value) => {
  console.log('updateChart', value)
  option.value.series[0].data[0].value = value.value
}

const getUserData = async () => {
  const params = {
    dId: props.config.selectedDevice.dId,
    variable: props.config.variable,
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchData(params)
    data.forEach((item: any) => {
      option.value.series[0].data[0].value = item.value
    })
  } catch (error) {
    console.log('Reconectando...')
  }
}

const symbols = [
  'path://M316.099,85.846c-24.586-35.32-45.821-65.827-50.974-80.433c-1.139-3.215-4.145-5.372-7.554-5.414 c-3.15,0.096-6.476,2.044-7.68,5.227c-5.244,13.812-25.405,42.765-48.752,76.314C147.671,158.326,74.447,263.494,74.447,331.917 c0,100.926,82.103,183.034,183.029,183.034s183.029-82.108,183.029-183.034C440.505,264.6,368.599,161.285,316.099,85.846z',
];

const bodyMax = ref<number>();

const labelSetting: echarts.PictorialBarSeriesOption['label'] = {
  show: true,
  position: 'bottom',
  offset: [0, -100],
  formatter: function (param: any) {
    return +param.value.toFixed(0) + ` ${props.config.unit}`;
  },
  fontSize: 18,
  fontFamily: 'Arial'
};

const option = ref({
  tooltip: {
    formatter: '{a} <br/>{c} ' + props.config.unit
  },
  legend: {
    data: [props.config.variableFullName],
    show: false
  },
  xAxis: {
    data: [19],
    axisTick: { show: false },
    axisLine: { show: false },
    axisLabel: { show: false }
  },
  yAxis: {
    max: bodyMax,
    axisTick: { show: false },
    axisLine: { show: false },
    axisLabel: { show: false },
    offset: 20,
    splitLine: { show: false }
  },
  grid: {
    top: 'center',
    show: false,
    width: 250,
    height: 250
  },
  markLine: {
    z: -100
  },
  series: [
    {
      name: props.config.variableFullName,
      type: 'pictorialBar',
      symbolClip: true,
      symbolBoundingData: bodyMax,
      label: labelSetting,
      itemStyle: {
        color: props.config.fontColor
      },

      data: [
        {
          value: 144,
          symbol: symbols[0]
        }
      ],
      z: 10
    },
    {
      name: 'Total',
      type: 'pictorialBar',
      symbolBoundingData: bodyMax,
      animationDuration: 0,
      itemStyle: {
        color: '#ccc'
      },
      data: [
        {
          value: 100,
          symbol: symbols[0]
        }
      ]
    }
  ]
});

watch(props.config, () => {
  bodyMax.value = +props.config.yAxismax
  option.value.legend.data = [props.config.variableFullName]
  option.value.xAxis.data = [props.config.unit]
}, { immediate: true })

</script>
