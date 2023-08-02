<template>
  <CardContainer :title="props.config.variableFullName" :widget="true" class="text-center">
    <template #main>
      <img :src="urlStream"/>
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import { Handler } from 'mitt';
import CardContainer from '@/components/shared/CardContainer.vue'
import { useSocket } from '@/composables/useSocket';
const { user } = useAuth()
const { socket } = useSocket()
interface Props {
  config: {
    variableFullName: string,
    variable: string,
    selectedDevice: {
      name: string,
      dId: string
    },
    variableType: string,
    widget: string,
    font: string,
    width: string
  }
}

const props = defineProps<Props>()
const urlStream = ref<string>()

socket.on(`${user.value.userData.plantId}/stream`, (data: string) => {
  urlStream.value = data
})

</script>
