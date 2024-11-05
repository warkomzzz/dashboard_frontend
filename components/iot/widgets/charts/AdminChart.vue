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
const hour = ref<number>()
const nowTime = ref(Date.now())
const time = ref(Date.now())
const topic = ref(
  `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`,
)

// Observer to update the topic
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice?.plantId}/${props.config.selectedDevice?.dId}/${props.config.variable}/sdata`
  },
)

const datas = ref<DataChart[]>([])
const Totalizator = ref()
const DATA_LENGTH = ref<number>(120)

// When mounting the component
onMounted(async () => {
  eventBus.on(topic.value, procesAdminReceivedData)
  await getUserData()
  getNow()
})

// When disassembling the component
onUnmounted(() => {
  eventBus.off(topic.value)
})

// Reactive observer to get user data
watchEffect(async () => {
  hour.value = useHoursStore().hours
  DATA_LENGTH.value = hour.value * 2
  await getUserData()
})

// Function to get user data
async function getUserData() {
  const params = {
    dId: props.config.selectedDevice?.dId ?? '',
    variable: props.config.variable ?? '',
    chartTimeAgo: hour.value ?? 60,
  }
  try {
    const { data } = await fetchData(params)
    if (data.length > 0) { // Check if there is data
      Totalizator.value = data[data.length - 1].totalizator
      value.value = data[data.length - 1]?.value
      datas.value = []
      data.forEach((element) => {
        const aux = []
        aux.push({
          x: new Intl.DateTimeFormat('es-CL', {
            timeStyle: 'medium',
          }).format(new Date(element.createdAt)),
          y: +element.value.toFixed(2),
        })
        datas.value.push(...aux)
      })
      isWarning.value = false;  // Reset warning if there is data
    } else {
      isWarning.value = true; // Trigger warning if there is no data
    }
  } catch (error) {
    console.error(error);
    isWarning.value = true; // Activate warning in case of error
  }
}

const isWarning = ref(false);
const warningTimeout = ref<number | null>(null); // Change to number | null
const warningThreshold = 30000;

function procesAdminReceivedData(data: any) {
  time.value = Date.now()

  if (data) {
    // Reset warning if new data is received
    if (warningTimeout.value !== null) {
      clearTimeout(warningTimeout.value);
    }
    isWarning.value = false; // Data is received, so no warning

    const aux = []
    aux.push({
      x: new Intl.DateTimeFormat('es-CL', {
        timeStyle: 'short',
        dateStyle: 'short',
      }).format(new Date(data.time)),
      y: +data.value.toFixed(2),
    })
    datas.value.push(...aux)
    if (datas.value.length > DATA_LENGTH.value)
      datas.value.shift()

    value.value = +data.value.toFixed(2)

    if (props.config.variableFullName.includes('CAUDAL')) {
      Totalizator.value = data.totalizator;
    }

    // Reset warning timeout if there is data
    warningTimeout.value = null;
  } else {
    // If there is no data, trigger the warning after a while
    warningTimeout.value = window.setTimeout(() => {
      isWarning.value = true;
    }, warningThreshold);
  }
}

function getNow() {
  nowTime.value = Date.now()
  setTimeout(() => {
    getNow()
  }, 1000)
}
</script>

<template>
  <CardContainer class="items-center text-sm bg-white dark:bg-darkCard"
    :title="`${props.config.variableFullName}${isWarning ? ' ⚠️' : ''}`">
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
      <div class="justify-between items-center w-full text-grayColor dark:text-slate-300 px-4 py-2"
        :class="props.config.variableFullName.includes('CAUDAL') ? 'flex' : 'hidden'">
        <span>Totalizador</span>
        <span class="text-grayColor dark:text-slate-300">{{ Totalizator?.toFixed(2) ?? '---' }} m<sup>3</sup></span>
      </div>
    </template>
  </CardContainer>
</template>
