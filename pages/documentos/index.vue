<script lang="ts" setup>
import { useFile } from '@/composables/useFile';

definePageMeta({
  middleware: ['authentication'],
});

const { documents } = useFile();
</script>

<template>
  <FileComponent :files="documents" title="Documentos" :loading="isLoading" />
</template>
