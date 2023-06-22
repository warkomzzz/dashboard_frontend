<template>
  <FileComponent :files="documents" title="Documentos"/>
</template>

<script lang="ts" setup>
import { useFile } from '~~/composables/useFile';

definePageMeta({
  title: 'Documentos',
  description: 'Pagina de Docuementos',
  middleware: ['authentication'],
})

const { documents } = useFile()

</script>
