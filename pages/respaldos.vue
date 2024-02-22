<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['auth'],
})

const { respaldos, isLoading } = useFile('respaldos')
</script>

<template>
  <FileComponent :files="respaldos" title="Respaldos" :loading="isLoading" />
</template>
