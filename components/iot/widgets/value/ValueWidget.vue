<template>
  <CardContainer
    class="py-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <h1
        class="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#026688] to-[#f3c675] mb-4"
      >
          {{ value ?? '---' }}
        </h1>
      <span class="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#026688] to-[#f3c675] mb-4">{{ props.config.unit }}</span>
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import { Handler } from 'mitt';
import CardContainer from '@/components/shared/CardContainer.vue'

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

const props = defineProps<Props>()
const value = ref<number>()

const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
)
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
  }
)

onMounted(async () => {
  eventBus.on(topic.value, updateChart)
  await getUserData()
})

onUnmounted(() => {
  eventBus.off(topic.value)
})

const updateChart: Handler = (data) => {
  value.value = data.value
}

const getUserData = async () => {
  const params = {
    dId: props.config.selectedDevice.dId,
    variable: props.config.variable,
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchData(params)
    data.forEach((item: any) => {
      value.value = item.value
    })
  } catch (error) {
    console.log('Reconectando...')
  }
}

</script>
