<script setup lang="ts">
import type { Handler } from 'mitt'
import CardContainer from '@/components/shared/CardContainer.vue'
import type { WidgetElement } from '@/interfaces/device'

interface Props {
  config: WidgetElement
}

const props = defineProps<Props>()
const { user } = useAuth()
const urlStream = ref<string>('')

onMounted(() => {
  eventBus.on(`${user.value.userData.plantId}/stream`, insertUrlVideoStream)
})

onUnmounted(() => {
  eventBus.off(`${user.value.userData.plantId}/stream`, insertUrlVideoStream)
})

function insertUrlVideoStream(data: any) {
  urlStream.value = data
}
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
