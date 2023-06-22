<template>
  <FileComponent :files="plans" title="Planos"/>
</template>

<script lang="ts" setup>
import { useFile } from '../../composables/useFile';

definePageMeta({
  title: 'Planos',
  description: 'Pagina de Planos',
  middleware: ['authentication'],
})

const { plans } = useFile()
</script>
