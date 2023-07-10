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
import eventBus from '@/utils/eventBus'

type Data = {
  x: string
  y: number
}

type Chart = {
  ncconfig: {
    variable: string
    variableFullName: string
    fontColor: string
    yAxismin: string
    yAxismax: string
    unit: string
  }
  datas: Data[]
}

interface Props {
  ncconfig: {
    variable: string
    fontColor: string
    yAxismin: string
    yAxismax: string
    unit: string
  }
  charts: Chart[]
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
const resetFunction: Handler = (reset) => {
  if (reset) {
    myChart.value.chart.resetZoom()
  }
}
onMounted(() => {
  eventBus.on(`reset/${props.ncconfig.variable}`, resetFunction)
})
onBeforeUnmount(() => {
  eventBus.off(`reset/${props.ncconfig.variable}`)
})
const data = computed(() => ({
  datasets: props.charts.map((chart) => ({
    label: chart.ncconfig.variableFullName,
    data: chart.datas,
    borderColor: chart.ncconfig.fontColor,
    backgroundColor: chart.ncconfig.fontColor,
    tension: 0.1,
    fill: false,
    borderWidth: 1,
    pointRadius: 1,
    pointHoverBackgroundColor: chart.ncconfig.fontColor,
    pointHoverBorderColor: chart.ncconfig.fontColor,
  })),
}))
const options = computed(() => ({
  maintainAspectRatio: false,
  interaction: {
    mode: 'nearest',
    axis: 'x',
  },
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
        callback: (value: Date) => {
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
      min: Number(props.ncconfig.yAxismin),
      max: Number(props.ncconfig.yAxismax),
    },
  },
  plugins: {
    tooltip: {
      mode: 'x',
      position: 'nearest',
      /*  axis: 'x', */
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
            return `${label}: ${context.formattedValue} ${props.ncconfig.unit}`
          }
          return `${context.formattedValue} ${props.ncconfig.unit}`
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
