<template>
  <div>
    <BaseButton class="p-2" @click="reset()">
      <template #name>
        <span>Resetear</span>
      </template>
    </BaseButton>
    <Line ref="myChart" :data="data" :options="options" />
  </div>
</template>

<script setup>
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
} from 'chart.js'
import { Line } from 'vue-chartjs'
import { format, toDate } from 'date-fns'
import 'chartjs-adapter-date-fns'
import zoomPlugin from 'chartjs-plugin-zoom'
const props = defineProps({
  ncconfig: {
    type: Object,
    default: () => {}
  },
  datas: {
    type: Array,
    default: () => []
  }
})
const { ncconfig, datas } = toRefs(props)
const myChart = ref(null)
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
const reset = () => {
  myChart.value.chart.resetZoom()
}
const data = computed(() => ({
  datasets: [
    {
      label: false,
      backgroundColor: ncconfig.value.fontColor,
      borderColor: ncconfig.value.fontColor,
      borderWidth: 1,
      hoverBackgroundColor: '#cc0000',
      hoverBorderColor: '#cc0000',
      data: datas.value
    }
  ]
}))
const options = computed(() => ({
  maintainAspectRatio: false,
  scales: {
    x: {
      type: 'time',
      time: {
        unit: 'minute',
        displayFormats: {
          hour: 'HH:mm'
        },
        tooltipFormat: 'dd MMMM, HH:mm'
        /* minUnit: 'hour' */
      },
      ticks: {
        callback: (value) => {
          const dateValue = toDate(value)
          return format(
            dateValue,
            dateValue.getHours() === 0 ? 'dd MMMM' : 'HH:mm'
          )
        },
        includeBounds: true,
        maxRotation: 0,
        minRotation: 0,
        autoSkip: true,
        maxTicksLimit: 10
      },
      grid: {
        display: false
      },
      title: {
        display: false
      }
    },
    y: {
      min: Number(ncconfig.value.min),
      max: Number(ncconfig.value.max)
    }
  },
  plugins: {
    zoom: {
      zoom: {
        drag: {
          enabled: true
        },
        pinch: {
          enabled: true
        },
        mode: 'xy'
      },
      resetZoom: true
    },
    legend: {
      display: false
    }
  }
}))

</script>
