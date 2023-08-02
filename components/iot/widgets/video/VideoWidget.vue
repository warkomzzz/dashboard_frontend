<template>
  <CardContainer :title="props.config.variableFullName" :widget="true" class="text-center">
    <template #main>
      <img :src="urlStream"/>
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import { Handler } from 'mitt';
import CardContainer from '~~/components/shared/CardContainer.vue'
const { user } = useAuth()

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
const topic = ref(
  `stream`
)
onMounted(() => {
  eventBus.on(topic.value, procesAdminReceivedData)
})
onUnmounted(() => {
  eventBus.off(topic.value)
})

const procesAdminReceivedData: Handler = (data: any) => {
  urlStream.value = data
}
</script>
