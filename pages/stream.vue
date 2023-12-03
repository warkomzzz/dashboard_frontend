<script setup>
import CardContainer from '@/components/shared/CardContainer.vue';
import BaseButton from '@/components/shared/BaseButton.vue';
import { useSocket } from '~~/composables/useSocket';

definePageMeta({
  layout: 'auth',
  middleware: ['authentication', 'stream'],
});

const video = ref(null);
const preview = ref(null);
const context = ref(null);
const quality = ref(0.75);

onMounted(() => {
  context.value = preview.value.getContext('2d');
  preview.value.width = 360;
  preview.value.height = 232;
});

const { socket } = useSocket();
const loadVideo = (stream) => {
  video.value.srcObject = stream;
  video.value.onloadedmetadata = () => {
    video.value.play();
  };
};

const showVideo = () => {
  if (video.value.readyState === video.value.HAVE_ENOUGH_DATA) {
    context.value.drawImage(
      video.value,
      0,
      0,
      preview.value.width,
      preview.value.height,
    );
    socket.emit('video-stream', preview.value.toDataURL('image/webp'));
  }
};
const handleButton = () => {
  navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
    loadVideo(stream);
    setInterval(() => {
      showVideo();
    }, 250);
  });
};
</script>

<template>
  <div class="">
    <CardContainer class="">
      <template #main>
        <h1>Emision en directo</h1>
        <BaseButton @click="handleButton">
          <template #name> Emitir </template>
        </BaseButton>
        <video ref="video" class="w-[800px] h-[600px]" autoplay="true"></video>
        <canvas ref="preview"></canvas>
        <div class="status"></div>
      </template>
    </CardContainer>
  </div>
</template>
