<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'
import 'element-plus/theme-chalk/dark/css-vars.css'
import { ElNotification } from 'element-plus'
import { io } from 'socket.io-client'
import config from '@/utils/config'
import { useAuth } from '@/composables/useAuth'
import DashboardLayout from '~/components/iot/Layout.vue'
import eventBus from '@/utils/eventBus'

interface Data {
  plantId: string
  dId: string
  variable: string
  value: number
  deviceName: string
}

const { user } = useAuth()

const socket = io(config.BASE_URL, {
  extraHeaders: {
    'x-token': `${user.value.token}`,
  }})
socket.on('connect', () => {
  console.log('Connected')
})

socket.on(`${user.value.userData.plantId}/sdata`, (data: Data) => {
  eventBus.emit(`${data.plantId}/${data.dId}/${data.variable}/sdata`, data)
})

socket.on('disconnect', () => {
  console.log('socket disconnected')
})

socket.on(`${user.value.userData.plantId}/notif`, (data: Data) => {
  ElNotification({
    title: 'Anomalia Detectada',
    message: `El dispositivo ${data.deviceName} ha detectado una anomalia.`,
    type: 'warning',
  })
})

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
