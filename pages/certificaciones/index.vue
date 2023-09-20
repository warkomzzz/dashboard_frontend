<template>
  <FileComponent
    :files="certifications"
    title="Certificaciones"
    :loading="isLoading"
  />
</template>

<script lang="ts" setup>
import { useCertification } from '@/composables/useCertification';

definePageMeta({
  middleware: ['authentication'],
});

useHead({
  title: 'Certificaciones',
  meta: [
    {
      name: 'description',
      content:
        'En esta seccion podrás ver las certificaciones clasificados por las distintas categorias exitentes en su planta.',
    },
    {
      name: 'keywords',
      content: 'Certificaciones, electrónica, IoT, ingelsa chile',
    },
  ],
});

const { certifications, isLoading } = useCertification();
</script>
