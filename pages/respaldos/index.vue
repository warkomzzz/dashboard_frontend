<script lang="ts" setup>
import { useFile } from '@/composables/useFile';

definePageMeta({
  middleware: ['authentication'],
});

useHead({
  title: 'Respaldos',
  meta: [
    {
      name: 'description',
      content:
        'En esta seccion podrás ver los respaldos clasificados por las distintas categorias exitentes en su planta.',
    },
    { name: 'keywords', content: 'Respaldos, electrónica, IoT, ingelsa chile' },
  ],
});

const { respaldos } = useFile();
</script>

<template>
  <FileComponent :files="respaldos" title="Respaldos" :loading="isLoading" />
</template>
