<template>
  <CardContainer :title="props.config.variableFullName" :widget="true" class="text-center">
    <template #main>
      <canvas id="canvas"></canvas>
    </template>
  </CardContainer>
</template>

<script setup lang="ts">
import JSMpeg from '@cycjimmy/jsmpeg-player'
import CardContainer from '~~/components/shared/CardContainer.vue'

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

const player = ref<any>(null)
const wsUrl = `${config.URL_STREAM}` // Reemplaza esto con la URL de tu WebSocket

onMounted(() => {
  player.value = new JSMpeg.Player(wsUrl, {
    canvas: document.getElementById('canvas'),
  })
})
onBeforeUnmount(() => {
  if (player.value) {
    player.value.destroy()
  }
})
</script>
