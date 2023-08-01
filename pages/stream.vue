<script setup>
import { IconLock } from '@tabler/icons-vue'
import Sweet from 'sweetalert2'
import { useRouter } from 'vue-router'
import CardContainer from '@/components/shared/CardContainer.vue'
import config from '@/utils/config'
import BaseButton from '@/components/shared/BaseButton.vue'

const route = useRoute()
const router = useRouter()
definePageMeta({
  layout: 'auth',
  middleware: ['authentication'],
})

const video = ref(null)
const preview = ref(null)
const context = ref(null)

onMounted(() => {
  context.value = preview.value.getContext('2d')
  preview.value.width = 512
  preview.value.height = 384
})

const { socket } = useSocket()

const loadVideo = (stream) => {
  video.value.srcObject = stream
  video.value.onloadedmetadata = () => {
    video.value.play()
  }
}

const showVideo = () => {
  if (video.value.readyState === video.value.HAVE_ENOUGH_DATA) {
    context.value.drawImage(video.value, 0, 0, preview.value.width, preview.value.height)
    socket.emit('stream', preview.value.toDataURL('image/webp'))
  }
}
const handleButton = () => {
  navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
    loadVideo(stream)
    setInterval(() => {
      showVideo()
    }, 100)
  })
}
</script>

<template>
  <div class="">
    <CardContainer
      class=""
    >
      <template #main>
        <h1>Emision en directo</h1>
        <BaseButton @click="handleButton">
          <template #name>
            Emitir
          </template>
        </BaseButton>
        <video ref="video" class="w-[800px] h-[600px]" autoplay="true"></video>
        <canvas ref="preview"></canvas>
        <div class="status"></div>
      </template>
    </CardContainer>
  </div>
</template>
