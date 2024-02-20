<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['authentication'],
})

const { certifications, isLoading } = useFile('certification')
</script>

<template>
  <FileComponent
    :files="certifications"
    title="Certificaciones"
    :loading="isLoading"
  />
</template>
