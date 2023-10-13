<script setup lang="ts">
interface Event {
  (e: 'drag-start'): void;
  emit: (e: 'drag-start', event: MouseEvent) => void;
}

interface EventToggle {
  (e: 'toggle'): void;
  emit: (e: 'toggle') => void;
}

interface Props {
  position: {
    cx: number;
    cy: number;
    r: number;
  };
  color: string;
}

const props = defineProps<Props>();
/* const events = defineEmits<Event>(); */
/* const eventToggle = defineEmits<EventToggle>() */
/* const dragStart = (event) => {
  events.emit('drag-start', event);
}; */

/* const toggle = () => {
  eventToggle.emit('toggle');
}; */
</script>

<template>
  <circle
    :cx="props.position.cx"
    :cy="props.position.cy"
    :r="props.position.r"
    :fill="props.color"
    @mousedown="dragStart"
    @click="toggle"
  />
</template>
