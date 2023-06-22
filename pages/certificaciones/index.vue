<template>
  <FileComponent :files="certifications" title="Certificaciones"/>
</template>

<script lang="ts" setup>
import { useFile } from '@/composables/useFile';

definePageMeta({
  title: 'Certificaciones',
  description: 'Pagina de Certificaciones',
  middleware: ['authentication'],
})

const { certifications } = useFile()
</script>
