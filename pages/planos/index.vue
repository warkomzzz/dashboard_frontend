<script lang="ts" setup>
import { usePlan } from '@/composables/usePlans';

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

const { plans, isLoading } = usePlan();
</script>

<template>
  <FileComponent :files="plans" title="Planos" :loading="isLoading" />
</template>
