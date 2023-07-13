<template>
  <CardContainer title="Camara" class="text-center">
    <template #main>
      <canvas id="canvas"></canvas>
    </template>
  </CardContainer>
</template>

<script setup>
import JSMpeg from '@cycjimmy/jsmpeg-player'
import CardContainer from '~~/components/shared/CardContainer.vue'

const player = ref(null)
const wsUrl = 'ws://localhost:3002' // Reemplaza esto con la URL de tu WebSocket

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
