<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div
    class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
  >
    <h1>Home - Pump</h1>
    <div class="flex justify-between">
      <IconChartLine
        class=""
        :class="[send ? 'text-pink-400' : 'text-blue-400']"
      />
      <BaseButton @click="sendData">
        <template #name>
            <span class="text-xs">OFF</span>
        </template>
      </BaseButton>
    </div>
  </div>
</template>

<script setup>
import { IconChartLine } from '@tabler/icons-vue'
const send = ref(false)
const sendData = () => {
  send.value = true
  setTimeout(() => {
    send.value = false
  }, 500)
}
</script>
