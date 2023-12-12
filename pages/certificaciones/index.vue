<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['authentication'],
})

const { certifications, certificationLoading } = useFile()
</script>

<template>
  <FileComponent
    :files="certifications"
    title="Certificaciones"
    :loading="certificationLoading"
  />
</template>
