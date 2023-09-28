<script setup lang="ts">
interface Props {
  indicators: any[];
}

const props = defineProps<Props>();
</script>

<template>
  <section
    class="relative flex flex-col gap-4 min-w-0 break-words bg-white dark:bg-darkCard shadow-xl dark:bg-slate-850 dark:text-[#989899] dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
  >
    <IotWidgetsIndicatorWidget
      v-for="item in props.indicators"
      :key="item.variable"
      :config="item"
    />
  </section>
</template>
