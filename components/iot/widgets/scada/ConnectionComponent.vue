<script setup lang="ts">
interface Props {
  pathData: string;
  color: string;
  strokeWidth: number;
}

const props = defineProps<Props>();
</script>

<template>
  <path
    :d="props.pathData"
    fill="none"
    :stroke="props.color"
    :stroke-width="props.strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    pointer-events="none"
  />
</template>
