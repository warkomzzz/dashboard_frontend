<template>
  <n-switch
    v-model="enabled"
    class=""
    @click="$emit('switch', enabled)"
  >
  </n-switch>
</template>

<script setup>
import { NSwitch } from 'naive-ui'
const enabled = ref(false)
defineEmits(['switch'])
</script>
