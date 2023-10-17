<script lang="ts" setup>
import { useRespaldo } from '@/composables/useRespaldo';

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

const { respaldos, isLoading } = useRespaldo();
</script>

<template>
  <FileComponent :files="respaldos" title="Respaldos" :loading="isLoading" />
</template>
