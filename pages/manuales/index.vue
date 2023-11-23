<script lang="ts" setup>
import { useFile } from '@/composables/useFile';
definePageMeta({
  middleware: ['authentication'],
});

useHead({
  title: 'Manuales',
  meta: [
    {
      name: 'description',
      content:
        'En esta seccion podrás ver los manuales clasificados por las distintas categorias exitentes en su planta.',
    },
    { name: 'keywords', content: 'Manuales, electrónica, IoT, ingelsa chile' },
  ],
});

const { manuals } = useFile();
</script>

<template>
  <FileComponent :files="manuals" title="Manuales" :loading="isLoading" />
</template>
