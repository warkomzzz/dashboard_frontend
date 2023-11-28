<script setup lang="ts">
import { useAuth } from '@/composables/useAuth'
import CardContainer from '@/components/shared/CardContainer.vue'

interface Props {
  config: {
    selectedDevice: {
      dId: string
    }
    variableFullName: string
    variable: string
    maxValue: number
    minValue: number
  }
}

const { user } = useAuth()

const props = defineProps<Props>()
const value = ref<number>()

const topic = ref(
  `${user.value.userData.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`,
)
watch(
  () => props.config,
  () => {
    topic.value = `${user.value.userData.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`
  },
)

const handleSlider = (value: number) => {
  eventBus.emit('mqtt-send', value)
}
</script>

<template>
  <CardContainer
    :title="props.config.variableFullName"
    class="text-center px-8 py-4 "
  >
    <template #main>
      <div class="relative">
        <input
          id="medium-range"
          type="range"
          v-model="value"
          class="w-full h-2 mb-6 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          :min="props.config.minValue"
          :max="props.config.maxValue"
          @change="() => handleSlider"
        />
        <span class="text-sm text-gray-500 dark:text-gray-400 absolute start-0 -bottom-2">{{ props.config.minValue }}</span>
        <span class="text-sm text-gray-500 dark:text-gray-400 absolute end-0 -bottom-2">{{ props.config.maxValue }}</span>
      </div>
    </template>
  </CardContainer>
</template>
