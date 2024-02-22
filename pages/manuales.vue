<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['auth'],
})

const { manuals, isLoading } = useFile('manual')
</script>

<template>
  <FileComponent :files="manuals" title="Manuales" :loading="isLoading" />
</template>
