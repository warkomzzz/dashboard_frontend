<script setup lang="ts">
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
} from 'echarts/components';
import VChart, { THEME_KEY } from 'vue-echarts';
import * as echarts from 'echarts';

use([CanvasRenderer, TitleComponent, TooltipComponent, LegendComponent]);

interface Props {
  config: {
    selectedDevice?: {
      dId: string;
      name: string;
      plantId: string;
    };
    variable: string;
    variableFullName: string;
    unit: string;
    icon?: string;
    font?: string;
    decimalPlaces?: number;
    demo?: boolean;
    fontColor: string;
  };
  datas: any;
}

const props = defineProps<Props>();

const option = ref<echarts.EChartsOption>({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      snap: true,
    },
    position: function (pt: any) {
      return [pt[0], '10%'];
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
        // eslint-disable-next-line import/namespace
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: '#fff',
          },
          {
            offset: 1,
            color: props.config.fontColor,
          },
        ]),
      },
      data: props.datas.map((data: any) => data.y),
    },
  ],
});

watch(
  props,
  () => {
    option.value.series[0].data = props.datas.map((data: any) => data.y);
    option.value.xAxis.data = props.datas.map((data: any) => data.x);
  },
  { immediate: true },
);
</script>

<template>
  <v-chart class="h-72" :option="option" autoresize />
</template>
