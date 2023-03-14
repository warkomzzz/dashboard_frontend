<template>
  <div
    class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
  >
    <div class="flex justify-between">
      <h3 class="">
        <i class="fa" aria-hidden="true" style="font-size: 30px"></i>
        <span> Hola </span>
      </h3>
      <h5 class="card-category pull-right">Hace 30 días</h5>
    </div>
    <div class="chart-area" style="height: 300px">
      <Bar :data="data" :options="options" class="h-full" />
    </div>
    <div class="card">
      <div class="d-flex justify-content-between align-items-center py-2 px-4">
        <h4 class="m-0 text-yellow-200">Totalizador</h4>
      </div>
    </div>
  </div>
</template>

<script>
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import { Bar } from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default {
  name: 'RtnumberChart',
  components: {
    Bar
  },
  data () {
    return {
      data: {
        labels: ['January', 'February', 'March'],
        datasets: [{ data: [40, 20, 12] }]
      },
      options: {
        responsive: true
      }
    }
  }
}
</script>
