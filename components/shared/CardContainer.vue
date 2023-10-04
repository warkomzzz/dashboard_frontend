<template>
  <section
    class="relative flex flex-col min-w-0 break-words bg-white dark:bg-[#2F3A52] shadow-xl dark:bg-slate-850 dark:text-[#989899] dark:shadow-dark-xl rounded-lg bg-clip-border p-4"
  >
    <div class="mb-1">
      <span
        class="text-sm text-gray-700 dark:text-gray-300 uppercase"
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
