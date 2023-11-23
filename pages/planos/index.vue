<script lang="ts" setup>
import { useFile } from '@/composables/useFile';

definePageMeta({
  middleware: ['authentication'],
});

useHead({
  title: 'Planos',
  meta: [
    {
      name: 'description',
      content:
        'En esta seccion podrás ver los planos clasificados por las distintas categorias exitentes en su planta.',
    },
    { name: 'keywords', content: 'Planos, electrónica, IoT, ingelsa chile' },
  ],
});

const { plans } = useFile();
</script>

<template>
  <FileComponent :files="plans" title="Planos" :loading="isLoading" />
</template>
