<script lang="ts" setup>
import { useOT } from '@/composables/useOT';

definePageMeta({
  middleware: ['authentication'],
});

const { OT, isLoading } = useOT();
</script>

<template>
  <FileComponent :files="OT" title="Orden de Trabajo" :loading="isLoading" />
</template>
