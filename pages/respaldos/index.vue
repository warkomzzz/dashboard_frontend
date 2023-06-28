<template>
  <FileComponent :files="respaldos" title="Respaldos"/>
</template>

<script lang="ts" setup>
import { useFile } from '../../composables/useFile';

definePageMeta({
  middleware: ['authentication'],
})

useHead({
  title: 'Ingelsa Chile - Respaldos',
  meta: [
    { name: 'description', content: 'Pagina de Respaldos' }
  ]
})

const { respaldos } = useFile()
</script>
