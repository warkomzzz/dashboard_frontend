<template>
  <div
    class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border"
  >
  </div>
</template>

<script setup>
import rtnumberchart from '../components/widgets/charts/AdminChart.vue'
import buttonwidget from '../components/widgets/button/index.vue'
import switchwidget from '../components/widgets/switch/index.vue'

definePageMeta({
  title: 'Dashboard',
  description: 'Dashboard page',
  middleware: ['authentication']
})

const config = ref({
  font: 'text-2xl',
  decimalPlaces: 2,
  unit: '°C'
})
</script>
