<template>
  <CardContainer
    class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <v-chart class="h-60 w-60" :option="option" autoresize />
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { BarChart } from 'echarts/charts';
import * as echarts from 'echarts';
// eslint-disable-next-line import/named
import { EChartsOption } from 'echarts';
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
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  MarkLineComponent,
  GridComponent,
  BarChart,
]);

interface Props {
  config: {
    selectedDevice: {
      dId: string;
      name: string;
      plantId: string;
    };
    variable: string;
    variableFullName: string;
    unit: string;
    decimalPlaces: number;
    demo: boolean;
    yAxismin: number;
    yAxismax: number;
    fontColor: string;
  };
}

const props = defineProps<Props>();

const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`,
);
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`;
  },
);

onMounted(async () => {
  eventBus.on(topic.value, updateChart);
  await getUserData();
});

onUnmounted(() => {
  eventBus.off(topic.value);
});

const updateChart: Handler = (value: any) => {
  option.value.series[0].data[0] = value.value?.toFixed(2);
};

const getUserData = async () => {
  const params = {
    dId: props.config.selectedDevice.dId,
    variable: props.config.variable,
    chartTimeAgo: 60,
  };
  try {
    const { data } = await fetchSingleData(params);
    option.value.series[0].data[0] = data.value?.toFixed(2)
  } catch (error) {
    console.log('Reconectando...');
  }
};

const option = ref<EChartsOption>({
  xAxis: {
    type: 'category',
    data: [props.config.variableFullName]
  },
  yAxis: {
    type: 'value',
    max: props.config.yAxismax,
    show: true,

  },
  grid: {
    top: 20,
    bottom: 20,
    left: 20,
    right: 20,
  },
  series: [
    {
      data: [null],
      type: 'bar',
      label: {
        show: true,
        position: 'top',
        color: props.config.fontColor,
        formatter: (params: any) => {
          return `${params.value} ${props.config.unit}`;
        },
      },
      showBackground: true,
      itemStyle: {
        // eslint-disable-next-line import/namespace
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: "rgb(255, 158, 68)" },
          { offset: 0.5, color: props.config.fontColor },
          { offset: 1, color: props.config.fontColor }
        ])
      },
    },
  ],
});
</script>
