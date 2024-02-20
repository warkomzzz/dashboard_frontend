<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['authentication'],
})

const { documents, isLoading } = useFile('document')
</script>

<template>
  <FileComponent :files="documents" title="Documentos" :loading="isLoading" />
</template>
