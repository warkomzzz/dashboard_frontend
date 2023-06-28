<template>
  <FileComponent :files="plans" title="Planos"/>
</template>

<script lang="ts" setup>
import { useFile } from '../../composables/useFile';

definePageMeta({
  middleware: ['authentication'],
})

useHead({
  title: 'Ingelsa Chile - Planos',
  meta: [
    { name: 'description', content: 'Pagina de Planos' }
  ]
})

const { plans } = useFile()
</script>
