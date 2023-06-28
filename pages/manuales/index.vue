<template>
  <FileComponent :files="manuals" title="Manuales"/>
</template>

<script lang="ts" setup>
import { useFile } from '~~/composables/useFile';
definePageMeta({
  middleware: ['authentication'],
})

useHead({
  title: 'Ingelsa Chile - Manuales',
  meta: [
    { name: 'description', content: 'Pagina de Manuales' }
  ]
})

const { manuals } = useFile()

</script>
