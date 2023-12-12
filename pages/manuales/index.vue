<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['authentication'],
})

const { manuals, manualLoading } = useFile()
</script>

<template>
  <FileComponent :files="manuals" title="Manuales" :loading="manualLoading" />
</template>
