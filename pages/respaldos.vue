<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['authentication'],
})

const { respaldos, respaldoLoading } = useFile()
</script>

<template>
  <FileComponent :files="respaldos" title="Respaldos" :loading="respaldoLoading" />
</template>
