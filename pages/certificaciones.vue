<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['auth'],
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
