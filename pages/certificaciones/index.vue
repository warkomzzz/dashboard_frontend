<template>
  <FileComponent :files="certifications" title="Certificaciones"/>
</template>

<script lang="ts" setup>
import { useFile } from '@/composables/useFile';

definePageMeta({
  middleware: ['authentication'],
})

useHead({
  title: 'Ingelsa Chile - Certificaciones',
  meta: [
    { name: 'description', content: 'Pagina de Certificaciones' }
  ]
})

const { certifications } = useFile()
</script>
