<template>
  <FileComponent :files="manuals" title="Manuales"/>
</template>

<script lang="ts" setup>
import { useFile } from '~~/composables/useFile';
definePageMeta({
  title: 'Manuales',
  description: 'Pagina de Manuales',
  middleware: ['authentication'],
})

const { manuals } = useFile()

</script>
