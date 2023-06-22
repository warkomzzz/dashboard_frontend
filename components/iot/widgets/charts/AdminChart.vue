<template>
  <CardContainer
    class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <div class="flex w-full justify-between px-4 items-center">
        <div class="flex items-center">
          <IconTemperature
            v-if="props.config.icon === 'temperature'"
            :color="props.config.fontColor"
            size="40"
          />
          <IconSunHigh
            v-if="props.config.icon === 'sun'"
            :color="props.config.fontColor"
            size="40"
          />
          <IconWindmillFilled
            v-if="props.config.icon === 'windmill'"
            :color="props.config.fontColor"
            size="40"
          />
          <IconRipple
            v-if="props.config.icon === 'ripple'"
            :color="props.config.fontColor"
            size="40"
          />
          <IconDropletFilled
            v-if="props.config.icon === 'droplet'"
            :color="props.config.fontColor"
            size="40"
          />
          <IconCloudRain
            v-if="props.config.icon === 'cloudrain'"
            :color="props.config.fontColor"
            size="40"
          />
          <span
            class="text-[#67748E] dark:text-slate-300"
            :class="props.config.font"
          >
            {{ props.config.variableFullName.slice(-8) === 'INACTIVO' ? '---' : value?.toFixed(props.config.decimalPlaces) }}
            {{ props.config.unit }}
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
        :ncconfig="props.config"
        :datas="datas"
        class="max-h-[300px]"
      />
      <div
        class="justify-between items-center w-full text-[#67748E] dark:text-slate-300 px-4 py-2"
        :class="(props.config.variableFullName.includes('NIVEL') || props.config.variableFullName.includes('TEMPERATURA') || props.config.variableFullName.includes('HUMEDAD')) ? 'hidden' : 'flex'"
        >
        <span>Totalizador</span>
        <span class="text-[#67748E] dark:text-slate-300"
          >{{ Totalizator }} m<sup>3</sup></span
        >
      </div>
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import {
  IconTemperature,
  IconSunHigh,
  IconWindmillFilled,
  IconRipple,
  IconDropletFilled,
  IconCloudRain,
} from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import eventBus from '~~/utils/eventBus'
import LineChart from '@/components/iot/Chart/LineChart.vue'
import { fetchData, lastData } from '~~/utils/dataProvider'
import { formatDate, getTimeAgo } from '~~/utils/functions'
import { useHoursStore } from '~~/store/hours'

type Data = {
  x: string
  y: number
}
type Payload = {
  value: number
  save: number
}

interface Props {
  config: {
    selectedDevice: {
      dId: string
      name: string
      plantId: string
    }
    variable: string
    variableFullName: string
    icon: string
    font: string
    fontColor: string
    unit: string
    decimalPlaces: number
    demo: boolean
  }
}

const { logout } = useAuth()

const props = defineProps<Props>()
const value = ref(0)
const hour = computed(() => useHoursStore().hours)
const isMounted = ref(true)
const nowTime = ref(Date.now())
const time = ref(Date.now())
const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
)
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
  }
)
const datas = ref<Data[]>([])
const Totalizator = ref()

onMounted(async () => {
  await lastDataFunction()
  eventBus.on(topic.value, procesAdminReceivedData)
  await getUserData()
  getNow()
})
onUnmounted(() => {
  eventBus.off(topic.value)
})

watch(hour, () => {
  getUserData()
})

const lastDataFunction = async () => {
  try {
    const res = await lastData(props.config.selectedDevice.dId, props.config.variable)
    value.value = res.lastdata?.value
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'No se pudo obtener los datos del gráfico',
      footer: 'Por favor, autentiquese nuevamente',
    })
  }
}

const getUserData = async () => {
  if (props.config.demo) {
    datas.value = [
      {
        x: '2021-11-06 23:39:30',
        y: 50,
      },
      {
        x: '2021-11-07 01:15:28',
        y: 60,
      },
      {
        x: '2021-11-08 09:00:28',
        y: 20,
      },
    ]
  } else {
    const params = {
      dId: props.config.selectedDevice.dId,
      variable: props.config.variable,
      chartTimeAgo: hour.value,
    }
    try {
      const { data, totalizator } = await fetchData(params)
      Totalizator.value = totalizator
      datas.value = []
      data.forEach((element) => {
        const aux = []

        aux.push({
          y: element.value,
          x: formatDate(new Date(element.time).getTime()),
        })

        datas.value.push(...aux)
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'No se pudo obtener los datos del gráfico',
        footer: 'Por favor, autentiquese nuevamente',
      }).then(() => {
        logout()
      })
    }
  }
}
const reset = ref(false)
const resetFunction = () => {
  reset.value = true
  eventBus.emit(`reset/${props.config.variable}`, reset.value)
  setTimeout(() => {
    reset.value = false
    eventBus.emit('reset', reset.value)
  }, 100)
}

const procesAdminReceivedData = (data: Payload) => {
  time.value = Date.now()
  value.value = data?.value

  setTimeout(() => {
    if (data) {
      getUserData()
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
