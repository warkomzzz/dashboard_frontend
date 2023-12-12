<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['authentication'],
})

const { plans, planLoading } = useFile()
</script>

<template>
  <FileComponent :files="plans" title="Planos" :loading="planLoading" />
</template>
