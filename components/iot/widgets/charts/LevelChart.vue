<template>
  <CardContainer
class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${props.config.variableFullName}`">
    <template #main>
  <v-chart class="h-60 w-[350px]" :option="option" autoresize />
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
  option.value.series[0].data[0].value = (+value.value).toFixed(2)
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
      option.value.series[0].data[0].value = item.value.toFixed(2)
    })
  } catch (error) {
    console.log('Reconectando...')
  }
}

const symbols = [
  'path://M652.03,854.86l-1.83,16.5h45.72l-3.66,45.83l125.12,3.2l12.03-50.86l373.82-4.26l19.36,55.59l113.38-3.67l5.49-51.33l109.73-1.83c0,0,18.29,1.83,20.12-7.33c1.83-9.17-1.83-139.32-1.83-139.32s23.17-87.97,30.48-142.97c7.31-54.99-19.51-262.16-103.63-329.98l-270.68,2.67l-9.55-34.79l9.89-1.7l-0.57-17.56l-21.47-0.28l-0.33-24.75l-54.67-0.37l-0.37,11.4l-38.53-1.1l-1.1-9.93l-60.55-0.74v20.6l-20.55,0.37l-1.83,23.17c3.18-0.12,6.36-0.25,9.54-0.37l0,0c-1.27,3.8-2.54,7.61-3.81,11.41c-2.79,8.37-5.59,16.73-8.38,25.1l-279.56,0.81c0,0-104.26,155.1-109.07,303.76C529.91,701.19,624.56,843.84,652.03,854.86z',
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
    width: 300,
    height: 150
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
          value: null,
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
  option.value.xAxis.data = [+props.config.unit]
}, { immediate: true })

</script>
