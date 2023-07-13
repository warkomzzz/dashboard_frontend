<template>
  <Line ref="myChart" :data="data" :options="options" />
</template>

<script setup lang="ts">
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js'
import { Line } from 'vue-chartjs'
import { toDate } from 'date-fns'
import 'chartjs-adapter-date-fns'
import zoomPlugin from 'chartjs-plugin-zoom'
import { Handler } from 'mitt'
import eventBus from '~~/utils/eventBus'
const props = defineProps({
  ncconfig: {
    type: Object,
    default: () => {},
  },
  datas: {
    type: Array,
    default: () => [],
  },
})
const { ncconfig, datas } = toRefs(props)
const myChart = ref()
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  zoomPlugin
)
const resetFunction: Handler = (reset) => {
  if (reset) {
    myChart.value.chart.resetZoom()
  }
}
onMounted(() => {
  eventBus.on(`reset/${ncconfig.value.variable}`, resetFunction)
})
onBeforeUnmount(() => {
  eventBus.off(`reset/${ncconfig.value.variable}`)
})
const data = computed(() => ({
  datasets: [
    {
      label: false,
      backgroundColor: ncconfig.value.fontColor,
      borderColor: ncconfig.value.fontColor,
      hoverBackgroundColor: '#cc0000',
      hoverBorderColor: '#cc0000',
      data: datas.value,
      tension: 0.1,
      fill: false,
      borderWidth: 1,
      pointRadius: 1,
    },
  ],
}))
const options = computed(() => ({
  maintainAspectRatio: false,
  scales: {
    x: {
      type: 'time',
      time: {
        unit: 'minute',
        displayFormats: {
          hour: 'HH:mm',
        },
        tooltipFormat: 'dd MMMM',
        /* minUnit: 'hour' */
      },
      ticks: {
        callback: (value: number) => {
          const dateValue = new Date(value)
          return new Intl.DateTimeFormat('es-ES', {
            dateStyle:
              dateValue.getDate() === new Date().getDate() ? 'short' : 'medium',
            timeStyle: 'medium',
          }).format(dateValue)
        },
        includeBounds: true,
        maxRotation: 0,
        minRotation: 0,
        autoSkip: true,
        maxTicksLimit: 7,
      },
      grid: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    y: {
      min: Number(ncconfig.value.yAxismin),
      max: Number(ncconfig.value.yAxismax),
    },
  },
  plugins: {
    tooltip: {
      mode: 'index',
      intersect: false,
      callbacks: {
        title: (context: { parsed: { x: number | Date } }[]) => {
          const dateValue = toDate(context[0].parsed.x)
          return new Intl.DateTimeFormat('es-ES', {
            dateStyle: 'short',
            timeStyle: 'short',
          }).format(dateValue)
        },
        label: (context: {
          dataset: { label: string }
          formattedValue: any
        }) => {
          const label = context.dataset.label || ''
          if (label) {
            return `${label}: ${context.formattedValue} : ${ncconfig.value.unit}`
          }
          return `${context.formattedValue} ${ncconfig.value.unit}`
        },
      },
    },
    zoom: {
      zoom: {
        drag: {
          enabled: true,
        },
        pinch: {
          enabled: true,
        },
        mode: 'xy',
      },
      resetZoom: true,
    },
    legend: {
      display: false,
    },
  },
}))
</script>
