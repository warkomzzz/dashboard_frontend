<template>
  <CardContainer
    :title="props.config.variableFullName"
    :widget="true"
    class="text-center"
  >
    <template #main>
      <img :src="urlStream" />
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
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

const { socket } = useSocket()
onUnmounted(() => {
  socket.disconnect()
})
const { user } = useAuth()
const props = defineProps<Props>()
const urlStream = ref<string>('')
socket.on(`${user.value.userData.plantId}/stream`, (data: string) => {
  urlStream.value = data
})
</script>
