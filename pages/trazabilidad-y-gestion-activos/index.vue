<script lang="ts" setup>
import { useDocument } from '@/composables/useDocument';

definePageMeta({
  middleware: ['authentication'],
});

const { documents, isLoading } = useDocument();
</script>

<template>
  <FileComponent :files="documents" title="Trazabilidad y Gestión de Activos" :loading="isLoading" />
</template>
