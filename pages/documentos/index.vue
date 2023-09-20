<script lang="ts" setup>
import { useDocument } from '@/composables/useDocument';

definePageMeta({
  middleware: ['authentication'],
});
useHead({
  title: 'Documentos',
  meta: [
    {
      name: 'description',
      content:
        'En esta seccion podrás ver los documentos clasificados por las distintas categorias exitentes en su planta.',
    },
    {
      name: 'keywords',
      content: 'Documentos, electrónica, IoT, ingelsa chile',
    },
  ],
});
const { documents, isLoading } = useDocument();
</script>

<template>
  <FileComponent :files="documents" title="Documentos" :loading="isLoading" />
</template>
