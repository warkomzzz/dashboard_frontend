<script lang="ts" setup>
import { useFile } from '@/composables/useFile';
definePageMeta({
  middleware: ['authentication'],
});

const { manuals } = useFile();
</script>

<template>
  <FileComponent :files="manuals" title="Manuales" :loading="isLoading" />
</template>
