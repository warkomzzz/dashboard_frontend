<template>
  <FileComponent :files="documents" title="Documentos"/>
</template>

<script lang="ts" setup>
import { useFile } from '~~/composables/useFile';

definePageMeta({
  middleware: ['authentication'],
})

useHead({
  title: 'Ingelsa Chile - Documentos',
  meta: [
    { name: 'description', content: 'Pagina de Docuemntos' }
  ]
})

const { documents } = useFile()

</script>
