<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['authentication'],
})

const { documents, documentLoading } = useFile()
</script>

<template>
  <FileComponent :files="documents" title="Documentos" :loading="documentLoading" />
</template>
