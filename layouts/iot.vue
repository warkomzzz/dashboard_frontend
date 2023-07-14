<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'
import 'element-plus/theme-chalk/dark/css-vars.css'
import DashboardLayout from '@/components/iot/Layout.vue'
import { useSocket } from '@/composables/useSocket'

const { socket } = useSocket()

onUnmounted(() => {
  socket.disconnect()
})
</script>

<template>
  <el-config-provider :locale="es">
    <DashboardLayout>
      <slot />
    </DashboardLayout>
  </el-config-provider>
</template>
