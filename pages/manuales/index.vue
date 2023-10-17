<script lang="ts" setup>
import { useManual } from '@/composables/useManual';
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

const { manuals, isLoading } = useManual();
</script>

<template>
  <FileComponent :files="manuals" title="Manuales" :loading="isLoading" />
</template>
