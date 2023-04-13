<template>
  <div>
    <n-date-picker v-model:value="range" type="datetimerange" clearable />
    <pre>{{ JSON.stringify(range) }}</pre>
  </div>
</template>

<script setup>
import { NDatePicker } from 'naive-ui'

const range = ref([118313526e4, Date.now()])
</script>
