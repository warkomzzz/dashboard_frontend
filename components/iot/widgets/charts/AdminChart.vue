<script setup lang="ts">
import Swal from 'sweetalert2'
import { Handler } from 'mitt'
import CardContainer from '@/components/shared/CardContainer.vue'
import eventBus from '@/utils/eventBus'
import LineChart from '@/components/iot/Chart/LineChart.vue'
import { fetchData } from '@/utils/dataProvider'
import { formatDate, getTimeAgo } from '@/utils/functions'
import { useHoursStore } from '@/store/hours'
import BaseButton from '@/components/shared/BaseButton.vue'
import IconComponent from '@/components/iot/IconComponent.vue'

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
const { user } = useAuth()

onMounted(async () => {
  eventBus.on(topic.value, procesAdminReceivedData)
  await getUserData()
  getNow()
})
onUnmounted(() => {
  eventBus.off(topic.value)
})

watch(hour, async () => {
  await getUserData()
})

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
      Totalizator.value = totalizator?.value
      const aux = data.slice(-5)
      const sum = aux.reduce(
        (a: number, b: { value: number }) => a + b.value,
        0
      )
      const promedio = sum / aux.length
      value.value = +promedio.toFixed(2)
      if (props.config.selectedDevice.dId === 'SALMONESAYSEN_ROLLIZO' && props.config.variable === 'NfH9f8fRSh') {
        value.value = aux[aux.length - 1]?.value
      }
      datas.value = []
      data.forEach((element) => {
        const aux = []

        aux.push({
          x: formatDate(new Date(element.time).getTime()),
          y: +element.value.toFixed(2),
        })

        datas.value.push(...aux)
      })
    } catch (error) {
      console.log('Reconectando...')
    }
  }
}
const reset = ref(false)
const resetFunction: Handler = () => {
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
      await getUserData()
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
          v-if="((user.userData.uid === '642f04c7e813140014d3e892') && ((props.config.variable === 'dBNDLqs81w') || (props.config.variable === '8rBug3TTPq')))"
            class="text-[#67748E] dark:text-slate-300"
            :class="props.config.font"
          >
            ---
            {{ props.config.unit }}
          </span>
          <span
          v-else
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
        <BaseButton class="p-2" @click="resetFunction">
          <template #name>
            <span>Resetear</span>
          </template>
        </BaseButton>
      </div>
      <LineChart
        v-if="((user.userData.uid === '642f04c7e813140014d3e892') && ((props.config.variable === 'dBNDLqs81w') || (props.config.variable === '8rBug3TTPq')))"
        :ncconfig="props.config"
        :datas="[]"
        class="max-h-[300px]"
      />
      <LineChart
        v-else
        :ncconfig="props.config"
        :datas="datas"
        class="max-h-[300px]"
      />
      <div
      v-if="((user.userData.uid === '642f04c7e813140014d3e892') && ((props.config.variable === 'dBNDLqs81w') || (props.config.variable === '8rBug3TTPq')))"
        class="justify-between items-center w-full text-[#67748E] dark:text-slate-300 px-4 py-2"
        :class="
          props.config.variableFullName.includes('CAUDAL') ? 'flex' : 'hidden'
        "
      >
        <span>Totalizador</span>
        <span class="text-[#67748E] dark:text-slate-300"
          > --- m<sup>3</sup></span
        >
      </div>

      <div
      v-else
        class="justify-between items-center w-full text-[#67748E] dark:text-slate-300 px-4 py-2"
        :class="
          props.config.variableFullName.includes('CAUDAL') ? 'flex' : 'hidden'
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
