<template>
  <FileComponent :files="respaldos" title="Respaldos"/>
</template>

<script lang="ts" setup>
import { useFile } from '../../composables/useFile';

definePageMeta({
  title: 'Respaldos',
  description: 'Pagina de Respaldos',
  middleware: ['authentication'],
})

const { respaldos } = useFile()
</script>
