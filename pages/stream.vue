<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue'
import BaseButton from '@/components/shared/BaseButton.vue'
import { useSocket } from '~~/composables/useSocket'

definePageMeta({
  layout: 'auth',
  middleware: ['authentication', 'stream'],
})

const video = ref<HTMLMediaElement>()
const preview = ref<HTMLCanvasElement>()
const context = ref<CanvasRenderingContext2D>()

onMounted(() => {
  context.value = preview.value?.getContext('2d') as CanvasRenderingContext2D
  preview.value!.width = 360
  preview.value!.height = 232
})

const { socket } = useSocket()
function loadVideo(stream: MediaStream) {
  video.value!.srcObject = stream
  video.value!.onloadedmetadata = () => {
    video.value!.play()
  }
}

function showVideo() {
  if (video.value?.readyState === video.value?.HAVE_ENOUGH_DATA) {
    context.value?.drawImage(
      video.value as HTMLVideoElement,
      0,
      0,
      preview.value!.width,
      preview.value!.height,
    )
    socket.emit('video-stream', preview.value?.toDataURL('image/webp'))
  }
}
function handleButton() {
  navigator.mediaDevices.getUserMedia({ video: true }).then((stream: MediaStream) => {
    loadVideo(stream)
    setInterval(() => {
      showVideo()
    }, 250)
  })
}
</script>

<template>
  <div class="">
    <CardContainer class="">
      <template #main>
        <h1>Emision en directo</h1>
        <BaseButton @click="handleButton">
          <template #name>
            Emitir
          </template>
        </BaseButton>
        <video ref="video" class="w-[800px] h-[600px]" autoplay="true" />
        <canvas ref="preview" />
        <div class="status" />
      </template>
    </CardContainer>
  </div>
</template>
