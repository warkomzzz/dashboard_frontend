<template>
  <Line :data="data" :options="options" />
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
  Legend
} from 'chart.js'
import { Line } from 'vue-chartjs'

const props = defineProps({
  ncconfig: {
    type: Object,
    default: () => {}
  }
})
const { ncconfig } = toRefs(props)

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)
const data = computed(() => ({
  labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
  datasets: [
    {
      label: false,
      backgroundColor: ncconfig.value.fontColor,
      borderColor: ncconfig.value.fontColor,
      borderWidth: 1,
      hoverBackgroundColor: '#cc0000',
      hoverBorderColor: '#cc0000',
      data: [65, 59, 80, 81, 56, 55, 40]
    }
  ]
}))
const options = computed(() => ({
  scales: {
    y: {
      min: Number(ncconfig.value.min),
      max: Number(ncconfig.value.max)
    }
  },
  plugins: {
    legend: {
      display: false
    }
  }
}))

</script>
