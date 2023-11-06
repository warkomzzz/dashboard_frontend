<script lang="ts" setup>
import { useDocument } from '@/composables/useDocument';

definePageMeta({
  middleware: ['authentication'],
});

const { documents, isLoading } = useDocument();
</script>

<template>
  <FileComponent :files="documents" title="Orden de Trabajo" :loading="isLoading" />
</template>
