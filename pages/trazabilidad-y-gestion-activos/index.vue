<script lang="ts" setup>
import { useTraceability } from '@/composables/useTraceability';

definePageMeta({
  middleware: ['authentication'],
});

const { traceability, isLoading } = useTraceability();
</script>

<template>
  <FileComponent :files="traceability" title="Trazabilidad y Gestión de Activos" :loading="isLoading" />
</template>
