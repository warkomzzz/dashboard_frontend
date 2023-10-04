<script setup lang="ts">
interface Props {
  indicators: any[];
}

const props = defineProps<Props>();
</script>

<template>
  <section
    class="relative flex flex-col gap-2 min-w-0 break-words bg-white dark:bg-[#2F3A52] shadow-xl dark:bg-slate-850 dark:text-[#989899] dark:shadow-dark-xl rounded-lg bg-clip-border p-4 py-1"
  >
    <div v-for="item in props.indicators" :key="item.variable">
      <IotWidgetsIndicatorWidget
        v-if="item.widget === 'indicator'"
        :config="item"
      />
      <IotWidgetsButtonSingleButton
        v-if="item.widget === 'singleButton'"
        :config="item"
      />
      <IotWidgetsValueIndicators
        v-if="item.widget === 'valueIndicator'"
        :config="item"
      />
    </div>
  </section>
</template>
