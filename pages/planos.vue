<script lang="ts" setup>
import { useFile } from '@/composables/useFile'

definePageMeta({
  middleware: ['auth'],
})

const { plans, isLoading } = useFile('plans')
</script>

<template>
  <FileComponent :files="plans" title="Planos" :loading="isLoading" />
</template>
