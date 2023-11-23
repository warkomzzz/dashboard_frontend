<template>
  <section
    class="relative flex flex-col min-w-0 break-words bg-white dark:bg-darkCard shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-lg bg-clip-border px-2 py-1 -z-0"
  >
    <div v-if="props.title" class="mb-1">
      <span
        class="text-sm text-primary dark:text-whiteContent uppercase"
        :class="props.widget ? 'text-center' : 'text-left'"
      >
        {{ props.title }}
      </span>
    </div>
    <slot name="main"></slot>
  </section>
</template>

<script setup lang="ts">
interface Props {
  title?: string;
  widget?: boolean;
}
const props = defineProps<Props>();
</script>
