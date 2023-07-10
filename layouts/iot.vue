<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'
import 'element-plus/theme-chalk/dark/css-vars.css'
import DashboardLayout from '~/components/iot/Layout.vue'
import eventBus from '@/utils/eventBus'
import { useSocket } from '@/composables/useSocket'

const { socket } = useSocket()

onMounted(() => {
  eventBus.on('mqtt-send', (data) => {
    socket.emit('mqtt-send', data)
  })
})

onUnmounted(() => {
  eventBus.off('mqtt-send')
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
