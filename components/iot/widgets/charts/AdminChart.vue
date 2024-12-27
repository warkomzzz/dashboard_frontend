<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue'
import eventBus from '@/utils/eventBus'
import LineChart from '@/components/iot/Chart/LineChart.vue'
import { fetchData } from '@/utils/dataProvider'
import { getTimeAgo } from '@/utils/functions'
import { useHoursStore } from '@/stores/hours'
import type { WidgetElement } from '@/interfaces/device'
import type { DataChart } from '~/interfaces/data'

// Properties interface
interface Props {
  config: WidgetElement
}

// Definition of properties
const props = defineProps<Props>()
const value = ref(0)
const lastValue = ref<number | null>(null) // Track the last value captured
const hour = ref<number>()
const nowTime = ref(Date.now())
const time = ref(Date.now())
const topic = ref(
  `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`,
)

watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`
  },
)

const datas = ref<DataChart[]>([])
const Totalizator = ref()
const DATA_LENGTH = ref<number>(120)

onMounted(async () => {
  eventBus.on(topic.value, procesAdminReceivedData)
  await getUserData()
  getNow()
})

onUnmounted(() => {
  eventBus.off(topic.value)
})

watchEffect(async () => {
  hour.value = useHoursStore().hours
  DATA_LENGTH.value = hour.value * 2
  await getUserData()
})

async function getUserData() {
  const params = {
    dId: props.config.selectedDevice?.dId ?? '',
    variable: props.config.variable ?? '',
    chartTimeAgo: hour.value ?? 60,
  }
  try {
    const { data } = await fetchData(params)

    // Filtrar datos: Ignorar el nivel si es 0 y no registrarlo
    const filteredData = data.filter((element) => {
      // Si el nombre de la variable incluye "NIVEL" y el valor es 0, ignorar
      if (props.config.selectedDevice?.dId.includes('SALMONESAYSEN_NILAHUE') &&
        props.config.variableFullName.includes('NIVEL') && element.value === 0) {
        return false
      }

      // FILTRO PARA SALMONESAYSEN_NILAHUE
      if (
        props.config.selectedDevice?.dId.includes('SALMONESAYSEN_NILAHUE') &&
        props.config.variableFullName.includes('CAUDAL') &&
        (element.value < 100 || element.value > 3000)
      ) {
        return false
      }
      // else if (
      //   props.config.selectedDevice?.dId.includes('SALMONESAYSEN_LOS_RAULIES') &&
      //   props.config.variableFullName.includes('EFLUENTE') && props.config.variableFullName.includes('AFLUENTE') &&
      //   (element.value < 60 || element.value > 1500)
      // ) {
      //   return false
      // }
      // else if (
      //   props.config.selectedDevice?.dId.includes('SALMONESAYSEN_ROLLIZO') &&
      //   props.config.variableFullName.includes('CAUDAL') &&
      //   (element.value < 60 || element.value > 1500)
      // ) {
      //   return false
      // }
      // else if (
      //   props.config.selectedDevice?.dId.includes('SALMONESAYSEN_LOS_CANELOS') &&
      //   props.config.variableFullName.includes('CAUDAL') &&
      //   (element.value < 60 || element.value > 1500)
      // ) {
      //   return false
      // }

      return true
    })

    if (filteredData.length > 0) {
      Totalizator.value = filteredData[filteredData.length - 1].totalizator
      value.value = filteredData[filteredData.length - 1]?.value
      lastValue.value = value.value // Guardar el último valor válido
      datas.value = []

      filteredData.forEach((element) => {
        const aux = []
        aux.push({
          x: new Intl.DateTimeFormat('es-CL', {
            timeStyle: 'medium',
          }).format(new Date(element.createdAt)),
          y: +element.value.toFixed(2),
        })
        datas.value.push(...aux)
      })
    }
  } catch (error) {
    console.error(error)
  }
}

function procesAdminReceivedData(data: any) {
  time.value = Date.now()
  setTimeout(() => {
    if (data) {
      // Si es "CAUDAL", aplicar filtro de rango
      if (
        props.config.selectedDevice?.dId.includes('SALMONESAYSEN_NILAHUE') &&
        props.config.variableFullName.includes('CAUDAL') &&
        (data.value < 100 || data.value > 3000)
      ) {
        return
      }
      // else if (
      //   props.config.selectedDevice?.dId.includes('SALMONESAYSEN_LOS_RAULIES') &&
      //   props.config.variableFullName.includes('EFLUENTE') && props.config.variableFullName.includes('AFLUENTE') &&
      //   (data.value < 60 || data.value > 1500)
      // ) {
      //   return
      // }
      // else if (
      //   props.config.selectedDevice?.dId.includes('SALMONESAYSEN_ROLLIZO') &&
      //   props.config.variableFullName.includes('CAUDAL') &&
      //   (data.value < 60 || data.value > 1500)
      // ) {
      //   return
      // }
      // else if (
      //   props.config.selectedDevice?.dId.includes('SALMONESAYSEN_LOS_CANELOS') &&
      //   props.config.variableFullName.includes('CAUDAL') &&
      //   (data.value < 60 || data.value > 1500)
      // ) {
      //   return
      // }

      // Si es "NIVEL" y el valor es 0, descartarlo
      if (props.config.selectedDevice?.dId.includes('SALMONESAYSEN_NILAHUE') &&
        props.config.variableFullName.includes('NIVEL') && data.value === 0) {
        return
      }

      const aux = []
      aux.push({
        x: new Intl.DateTimeFormat('es-CL', {
          timeStyle: 'short',
          dateStyle: 'short',
        }).format(new Date(data.time)),
        y: +data.value.toFixed(2),
      })
      datas.value.push(...aux)

      // Limitar la cantidad de datos en el gráfico
      if (datas.value.length > DATA_LENGTH.value) datas.value.shift()

      value.value = +data.value.toFixed(2)
      lastValue.value = value.value // Actualizar el último valor válido

      if (props.config.variableFullName.includes('CAUDAL'))
        Totalizator.value = data.totalizator
    }
  }, 1000)
}

function getNow() {
  nowTime.value = Date.now()
  setTimeout(() => {
    getNow()
  }, 1000)
}
</script>

<template>
  <CardContainer class="items-center text-sm bg-white dark:bg-darkCard" :title="`${props.config.variableFullName}`">
    <template #main>
      <div class="flex w-full justify-between py-2 items-center">
        <div class="flex items-center">
          <UIcon :name="props.config.icon ?? ''" class="w-7 h-7" :color="props.config.fontColor ?? ''" dynamic />
          <span class="text-grayColor dark:text-slate-300 text-sm" :class="props.config.font">
            {{
              props.config.variableFullName.slice(-8) === 'INACTIVO'
                ? '---'
                : value?.toFixed(2)
            }}
            {{ props.config.unit }}
          </span>
        </div>
        <span class="text-[12px] text-grayColor dark:text-slate-300">
          Hace {{ getTimeAgo((nowTime - time) / 1000) }}
        </span>
      </div>
      <LineChart :config="props.config" :datas="datas"
        :class="props.config.variableFullName.includes('CAUDAL') ? '' : 'h-[325px]'" />
      <div class="justify-between items-center w-full text-grayColor dark:text-slate-300 px-4 py-2" :class="props.config.variableFullName.includes('CAUDAL') ? 'flex' : 'hidden'
        ">
        <span>Totalizador</span>
        <span class="text-grayColor dark:text-slate-300">{{ Totalizator?.toFixed(2) ?? '---' }} m<sup>3</sup></span>
      </div>
    </template>
  </CardContainer>
</template>
