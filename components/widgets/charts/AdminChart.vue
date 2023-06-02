<template>
  <Card
    class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${config.selectedDevice.name} - ${config.variableFullName}`"
  >
    <template #main>
      <div class="flex w-full justify-between px-4 items-center">
        <div class="flex items-center">
          <IconTemperature
            v-if="config.icon === 'temperature'"
            :color="config.fontColor"
            size="40"
          />
          <IconSunHigh
            v-if="config.icon === 'sun'"
            :color="config.fontColor"
            size="40"
          />
          <IconWindmillFilled
            v-if="config.icon === 'windmill'"
            :color="config.fontColor"
            size="40"
          />
          <IconRipple
            v-if="config.icon === 'ripple'"
            :color="config.fontColor"
            size="40"
          />
          <IconDropletFilled
            v-if="config.icon === 'droplet'"
            :color="config.fontColor"
            size="40"
          />
          <IconCloudRain
            v-if="config.icon === 'cloudrain'"
            :color="config.fontColor"
            size="40"
          />
          <span class="text-[#67748E] dark:text-slate-300" :class="config.font">
            {{ value?.toFixed(config.decimalPlaces) }} {{ config.unit }}
          </span>
        </div>
        <span class="text-[12px] text-[#67748E] dark:text-slate-300">
          Hace {{ getTimeAgo((nowTime - time) / 1000) }}
        </span>
      </div>
      <div class="flex w-full justify-end mr-4">
          <BaseButton class="p-2" @click="resetFunction()">
            <template #name>
              <span>Resetear</span>
            </template>
          </BaseButton>
        </div>
      <LineChart
        v-if="isMounted"
        :ncconfig="config"
        :datas="datas"
        class="max-h-[300px]"
      />
<!--       <div
        v-if="config.variableFullName.slice(0,5) !== 'NIVEL'"
        class="flex justify-between items-center w-full text-[#67748E] dark:text-slate-300 px-4 py-2"
      >
        <span>Totalizador</span>
        <span class="text-lg text-[#67748E] dark:text-slate-300"
          >{{ Totalizator }} m<sup>3</sup></span
        >
      </div> -->
    </template>
  </Card>
</template>

<script setup>
import {
  IconTemperature,
  IconSunHigh,
  IconWindmillFilled,
  IconRipple,
  IconDropletFilled,
  IconCloudRain
} from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import eventBus from '~~/utils/eventBus'
import LineChart from '@/components/Chart/LineChart.vue'
import {
  fetchDataChart,
  lastData,
  /* totalizator, */
  fetchSupervisorDataChart
} from '~~/utils/dataProvider'
import { formatDate, getTimeAgo } from '~~/utils/functions'
import { useHoursStore } from '~~/store/hours'
import { useAuthStore } from '~~/store/auth'

const props = defineProps({
  config: {
    type: Object,
    default: () => {}
  }
})
const value = ref(0)
const hour = computed(() => useHoursStore().hours)
const isMounted = ref(true)
const nowTime = ref(Date.now())
const time = ref(Date.now())
const { config } = toRefs(props)
const topic = `${config.value.selectedDevice.plantId}/${config.value.selectedDevice.dId}/${config.value.variable}/sdata`

const datas = ref([])
/* const Totalizator = ref(0) */

onMounted(() => {
  eventBus.on(topic, procesAdminReceivedData)
  getAdminChartData()
  getLastData()
  getNow()
})
onUnmounted(() => {
  eventBus.off(topic)
})

watch(hour, () => {
  getAdminChartData()
})

const getAdminChartData = async () => {
  if (config.value.demo) {
    datas.value = [
      {
        x: '2021-11-06 23:39:30',
        y: 50
      },
      {
        x: '2021-11-07 01:15:28',
        y: 60
      },
      {
        x: '2021-11-08 09:00:28',
        y: 20
      }
    ]
  } else {
    const params = {
      dId: config.value.selectedDevice.dId,
      variable: config.value.variable,
      chartTimeAgo: hour.value
    }
    try {
      let data = []
      if (useAuthStore().user.userData.role === 'user') {
        data = await fetchDataChart(params)
      } else if (useAuthStore().user.userData.role === 'supervisor') {
        data = await fetchSupervisorDataChart(params)
      }
      /* Totalizador() */
      datas.value = []
      data.forEach((element) => {
        const aux = []

        aux.push({
          y: element.value,
          x: formatDate(new Date(element.time).getTime())
        })

        datas.value.push(...aux)
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'No se pudo obtener los datos del gráfico'
      })
      window.location.reload()
    }
  }
}
const getLastData = async () => {
  value.value =
    (await lastData(config.value.selectedDevice.dId, config.value.variable)) ??
    0
}

/* const Totalizador = async () => {
  const params = {
    dId: config.value.selectedDevice.dId,
    variable: config.value.variable
  }
  Totalizator.value = await totalizator(params)
} */
const reset = ref(false)
const resetFunction = () => {
  reset.value = true
  eventBus.emit('reset', reset.value)
  setTimeout(() => {
    reset.value = false
    eventBus.emit('reset', reset.value)
  }, 100)
}

const procesAdminReceivedData = (data) => {
  time.value = Date.now()
  value.value = data?.value

  setTimeout(() => {
    if (data.save === 1) {
      getAdminChartData()
      /* Totalizador() */
    }
  }, 1000)
}
const getNow = () => {
  nowTime.value = Date.now()
  setTimeout(() => {
    getNow()
  }, 1000)
}
</script>
