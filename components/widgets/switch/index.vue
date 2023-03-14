<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div
    class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
  >
    <h1>Home - Pump</h1>
    <div class="flex justify-between">
      <IconChartLine
        class="text-gray-400"
        :class="[send ? 'text-pink-400' : 'text-gray-400']"
      />
      <baseswitch @switch="toggle" />
    </div>
  </div>
</template>

<script setup>
import { IconChartLine } from '@tabler/icons-vue'
import baseswitch from '~~/components/BaseSwitch.vue'

const send = ref(true)
const toggle = (enabled) => {
  console.log('enabled: ', enabled)
  if (enabled) {
    send.value = true
  } else {
    send.value = false
  }
}
</script>
