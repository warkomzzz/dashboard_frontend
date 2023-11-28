<script lang="ts" setup>
import { useFile } from '@/composables/useFile';

definePageMeta({
  middleware: ['authentication'],
});

const { respaldos } = useFile();
</script>

<template>
  <FileComponent :files="respaldos" title="Respaldos" :loading="isLoading" />
</template>
