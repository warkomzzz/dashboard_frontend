<script setup lang="ts">
import Swal from 'sweetalert2'
import { Handler } from 'mitt'
import CardContainer from '@/components/shared/CardContainer.vue'
import eventBus from '@/utils/eventBus'
import MultiLineChart from '@/components/iot/Chart/MultiLineChart.vue'
import { fetchData } from '@/utils/dataProvider'
import { formatDate, getTimeAgo } from '@/utils/functions'
import { useHoursStore } from '@/store/hours'
import BaseButton from '@/components/shared/BaseButton.vue'
import IconComponent from '@/components/iot/IconComponent.vue'

type Data = {
  x: string
  y: number
}

interface Charts {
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
type Payload = {
  value: number
  save: number
}

type Config = {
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
  yAxismin: string
  yAxismax: string
  demo: boolean
}

interface Props {
  config: Config
  widgets: Config[]
}

/* const { logout } = useAuth() */

const props = defineProps<Props>()
const value = ref(0)

const hour = computed(() => useHoursStore().hours)
const isMounted = ref(true)
const nowTime = ref(Date.now())
const time = ref(Date.now())
const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/multi/sdata`
)
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/multi/sdata`
  }
)
const charts = ref<Charts[]>([])
const Totalizator = ref()

onMounted(() => {
  eventBus.on(topic.value, procesAdminReceivedData)
  props.widgets.forEach(async (_w, i) => {
    await getUserData(
      props.config.selectedDevice.dId,
      props.widgets[i].variable,
      hour.value
    )
  })
  getUserData(props.config.selectedDevice.dId, 'multi', hour.value)
  getNow()
})
onUnmounted(() => {
  eventBus.off(topic.value)
})

watch(hour, () => {
  props.widgets.forEach(async (w, i) => {
    await getUserData(
      props.config.selectedDevice.dId,
      props.widgets[i].variable,
      hour.value
    )
  })
  getUserData(props.config.selectedDevice.dId, 'multi', hour.value)
})

props.widgets.forEach((w) => {
  charts.value.push({
    ncconfig: {
      variable: w.variable,
      variableFullName: w.variableFullName,
      fontColor: w.fontColor,
      yAxismin: w.yAxismin,
      yAxismax: w.yAxismax,
      unit: w.unit,
    },
    datas: [],
  })
})

charts.value.push({
  ncconfig: {
    variable: 'multi',
    variableFullName: props.config.variableFullName,
    fontColor: props.config.fontColor,
    yAxismin: props.config.yAxismin,
    yAxismax: props.config.yAxismax,
    unit: props.config.unit,
  },
  datas: [],
})

const getUserData = async (
  dId: string,
  variable: string,
  chartTimeAgo: number
) => {
  if (props.config.demo) {
    charts.value = [
      {
        ncconfig: {
          variable: 'caudal',
          variableFullName: 'Caudal',
          fontColor: '#08f0c1',
          yAxismin: '0',
          yAxismax: '100',
          unit: 'm3/h',
        },
        datas: [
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
        ],
      },
      {
        ncconfig: {
          variable: 'caudal',
          variableFullName: 'Caudal',
          fontColor: '#4f46e5',
          yAxismin: '0',
          yAxismax: '100',
          unit: 'm3/h',
        },
        datas: [
          {
            x: '2021-11-06 23:39:30',
            y: 12,
          },
          {
            x: '2021-11-07 01:15:28',
            y: 43,
          },
          {
            x: '2021-11-08 09:00:28',
            y: 78,
          },
        ],
      },
    ]
  } else {
    const params = {
      dId,
      variable,
      chartTimeAgo,
    }
    try {
      const { data, totalizator } = await fetchData(params)
      if (variable === 'multi') {
        Totalizator.value = totalizator.value
        const aux = data.slice(-5)
        const sum = aux.reduce(
          (a: number, b: { value: number }) => a + b.value,
          0
        )
        const promedio = sum / aux.length
        value.value = +promedio.toFixed(2)
      }

      const aux: any = []
      data.forEach((element: { value: number; time: Date }) => {
        aux.push({
          y: element.value,
          x: formatDate(new Date(element.time).getTime()),
        })
      })

      charts.value.forEach((chart) => {
        if (chart.ncconfig.variable === data[0]?.variable) {
          chart.datas = aux
        }
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'No se pudo obtener los datos del gráfico',
        footer: 'Por favor, autentiquese nuevamente',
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

const procesAdminReceivedData: Handler = (data) => {
  time.value = Date.now()
  setTimeout(async () => {
    if (data) {
      for (let i = 0; i < props.widgets.length; i++) {
        await getUserData(
          props.config.selectedDevice.dId,
          props.widgets[i].variable,
          hour.value
        )
      }
      getUserData(props.config.selectedDevice.dId, 'multi', hour.value)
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

<template>
  <CardContainer
    class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <div class="flex w-full justify-between px-4 items-center">
        <div class="flex items-center">
          <IconComponent
            :icon="props.config.icon"
            size="40"
            :color="props.config.fontColor"
          />
          <span
            class="text-[#67748E] dark:text-slate-300"
            :class="props.config.font"
          >
            {{
              props.config.variableFullName.slice(-8) === 'INACTIVO'
                ? '---'
                : value?.toFixed(props.config.decimalPlaces)
            }}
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
      <MultiLineChart
        v-if="isMounted"
        :ncconfig="props.config"
        :charts="charts"
        class="max-h-[300px]"
      />
      <div
        class="justify-between items-center w-full text-[#67748E] dark:text-slate-300 px-4 py-2"
        :class="
          props.config.variableFullName.includes('NIVEL') ||
          props.config.variableFullName.includes('TEMPERATURA') ||
          props.config.variableFullName.includes('HUMEDAD')
            ? 'hidden'
            : 'flex'
        "
      >
        <span>Totalizador</span>
        <span class="text-[#67748E] dark:text-slate-300"
          >{{ Totalizator }} m<sup>3</sup></span
        >
      </div>
    </template>
  </CardContainer>
</template>
