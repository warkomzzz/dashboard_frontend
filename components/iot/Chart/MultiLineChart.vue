<script setup lang="ts">
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
} from 'echarts/components';
import VChart, { THEME_KEY } from 'vue-echarts';

use([CanvasRenderer, TitleComponent, TooltipComponent, LegendComponent]);

type Data = {
  x: string;
  y: number;
};

type Chart = {
  ncconfig: {
    variable: string;
    variableFullName: string;
    fontColor: string;
    yAxismin: string;
    yAxismax: string;
    unit: string;
  };
  datas: Data[];
};

interface Props {
  config: {
    variable: string;
    fontColor: string;
    yAxismin: string;
    yAxismax: string;
    unit: string;
  };
  charts: Chart[];
}

const props = defineProps<Props>();

const option = ref<echarts.EChartsOption>({
  tooltip: {
    trigger: 'axis',
    displayMode: 'single',
    align: 'center',
    axisPointer: {
      type: 'cross',
      snap: true,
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
    data: props.charts[0].datas.map((data: any) => data.x),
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
      name: props.charts[0].ncconfig.variableFullName,
      type: 'line',
      symbol: 'none',
      sampling: 'lttb',
      itemStyle: {
        color: props.charts[0].ncconfig.fontColor,
      },
      data: props.charts.map((data: any) => data.datas.y),
    },
    {
      name: props.charts[1].ncconfig.variableFullName,
      type: 'line',
      symbol: 'none',
      sampling: 'lttb',
      itemStyle: {
        color: props.charts[1].ncconfig.fontColor,
      },
      data: [],
    },
    {
      name: props.charts[2].ncconfig.variableFullName,
      type: 'line',
      symbol: 'none',
      sampling: 'lttb',
      itemStyle: {
        color: props.charts[2].ncconfig.fontColor,
      },
      data: [],
    },
    {
      name: props.charts[3].ncconfig.variableFullName,
      type: 'line',
      symbol: 'none',
      sampling: 'lttb',
      itemStyle: {
        color: props.charts[3].ncconfig.fontColor,
      },
      data: [],
    },
  ],
});

watch(
  props,
  () => {
    option.value.xAxis.data = props.charts[0].datas.map((data: any) => data.x);
    props.charts.forEach((chart: any, index: number) => {
      option.value.series[index].data = chart.datas.map((data: any) => data.y);
    });
  },
  { immediate: true },
);
</script>

<template>
  <v-chart class="h-96" :option="option" autoresize />
</template>
