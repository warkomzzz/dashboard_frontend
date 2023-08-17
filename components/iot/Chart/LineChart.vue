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
interface Props {
  ncconfig: {
    variable: string
    fontColor: string
    unit: string
    yAxismin: string
    yAxismax: string
  }
  datas: {
    x: string
    y: number
  }[]
  reset: boolean,

}
const props = defineProps<Props>()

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

watch(() => props.reset, () => {
  if (props.reset) {
    myChart.value.chart.resetZoom()
  }
}, { immediate: true })
const data = computed(() => ({
  datasets: [
    {
      label: false,
      backgroundColor: props.ncconfig.fontColor,
      borderColor: props.ncconfig.fontColor,
      hoverBackgroundColor: '#cc0000',
      hoverBorderColor: '#cc0000',
      data: props.datas,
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
        displayFormats: {
          hour: 'HH:mm',
        },
        tooltipFormat: 'dd MMMM',
      },
      ticks: {
        callback: (value: number) => {
          const dateValue = new Date(value)
          if (dateValue.getHours() === 0) {
            return new Intl.DateTimeFormat('es-ES', {
              dateStyle: 'short',
              timeStyle: 'short',
            }).format(dateValue)
          }
          return new Intl.DateTimeFormat('es-ES', {
            timeStyle: 'short',
          }).format(dateValue)
        },
        includeBounds: true,
        maxRotation: 0,
        minRotation: 0,
        autoSkip: true,
      },
      grid: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    y: {
      min: Number(props.ncconfig.yAxismin),
      max: Number(props.ncconfig.yAxismax),
    },
  },
  plugins: {
    tooltip: {
      mode: 'nearest',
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
            return `${label}: ${context.formattedValue} : ${props.ncconfig.unit}`
          }
          return `${context.formattedValue} ${props.ncconfig.unit}`
        },
      },
    },
    zoom: {
      zoom: {
        wheel: {
          enabled: true,
        },
        pinch: {
          enabled: true,
        },
        mode: 'xy',
      },
      pan: {
        enabled: true,
        mode: 'xy',
      },
      reset: {
        enabled: true,
      },
    },
    legend: {
      display: false,
    },
  },
}))
</script>
