<script setup lang="ts">
import type { Handler } from 'mitt'
import CardContainer from '@/components/shared/CardContainer.vue'

interface Props {
  config: {
    variableFullName: string
    variable: string
    selectedDevice: {
      name: string
      dId: string
    }
    variableType: string
    widget: string
    font: string
    width: string
  }
}

const props = defineProps<Props>()

onMounted(() => {
  eventBus.on(`${user.value.userData.plantId}/stream`, insertUrlVideoStream)
})

onUnmounted(() => {
  eventBus.off(`${user.value.userData.plantId}/stream`, insertUrlVideoStream)
})

const insertUrlVideoStream: Handler = (data: any) => {
  urlStream.value = data
}
const { user } = useAuth()
const urlStream = ref<string>('')
</script>

<template>
  <CardContainer
    :title="props.config.variableFullName"
    :widget="true"
    class="text-center"
  >
    <template #main>
      <img :src="urlStream">
    </template>
  </CardContainer>
</template>
