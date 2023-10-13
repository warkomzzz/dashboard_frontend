<script setup lang="ts">

interface Event {
  (e: 'drag-start'): void;
}

interface Props {
  position : {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  color: string;
}

const props = defineProps<Props>();

const events = defineEmits<Event>();

</script>

<template>
  <g>
    <rect
    :x="props.position.x"
    :y="props.position.y"
    :width="props.position.width"
    :height="props.position.height"
    :fill="props.color"
    @mousedown="emits('drag-start', $event)"
  />
  </g>
</template>
