<template>
  <Card class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center">
    <template #main>
      <div class="flex w-full justify-between px-4 items-center">
        <div class="flex items-center">
          <IconTemperature v-if="config.icon === 'temperature'" :color="config.fontColor" size="40"/>
          <IconSunHigh v-if="config.icon === 'sun'" :color="config.fontColor" size="40"/>
          <IconWindmillFilled v-if="config.icon === 'windmill'" :color="config.fontColor" size="40"/>
          <IconRipple v-if="config.icon === 'ripple'" :color="config.fontColor" size="40"/>
          <IconDropletFilled v-if="config.icon === 'droplet'" :color="config.fontColor" size="40"/>
          <IconCloudRain v-if="config.icon === 'cloudrain'" :color="config.fontColor" size="40"/>
            <span class="text-[#67748E]" :class="config.font">
              {{ value.toFixed(config.decimalPlaces) }} {{ config.unit }}
            </span>
        </div>
        <span class="text-[12px] text-[#67748E]">
        Hace {{ getTimeAgo((Date.now() - Date.now()) / 1000) }}
        </span>
      </div>
      <LineChart :ncconfig="config" :datas="data" />
          <div class="flex justify-between items-center w-full text-[#67748E] px-4 py-2">
            <span>Totalizador</span>
            <span class="text-lg text-[#67748E]">99999m<sup>3</sup></span>
          </div>
    </template>
  </Card>
</template>

<script setup>
import { IconTemperature, IconSunHigh, IconWindmillFilled, IconRipple, IconDropletFilled, IconCloudRain } from '@tabler/icons-vue'
import LineChart from '@/components/Chart/LineChart.vue'

const props = defineProps({
  config: {
    type: Object,
    default: () => {}
  }
})
const value = ref(0)
const { config } = toRefs(props)

const data = [{
  x: '2021-11-06 23:39:30',
  y: 50
}, {
  x: '2021-11-07 01:15:28',
  y: 60
}, {
  x: '2021-11-08 09:00:28',
  y: 20
}]

const getTimeAgo = (seconds) => {
  if (seconds < 0) {
    seconds = 0
  }

  if (seconds < 59) {
    return seconds.toFixed() + ' segundos'
  }

  if (seconds > 59 && seconds <= 3600) {
    seconds = seconds / 60
    return seconds.toFixed() + ' minutos'
  }

  if (seconds > 3600 && seconds <= 86400) {
    seconds = seconds / 3600
    return seconds.toFixed() + ' horas'
  }

  if (seconds > 86400) {
    seconds = seconds / 86400
    return seconds.toFixed() + ' dias'
  }
}
</script>
