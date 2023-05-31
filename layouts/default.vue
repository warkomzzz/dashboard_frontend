<template>
  <el-config-provider :locale="es">
    <DashboardLayout>
      <slot />
    </DashboardLayout>
  </el-config-provider>
</template>

<script setup>
import 'element-plus/theme-chalk/dark/css-vars.css'
import { ElNotification } from 'element-plus'
import mqtt from 'mqtt-browser'
import es from 'element-plus/dist/locale/es.mjs'
import Swal from 'sweetalert2'
import config from '../utils/config'
import eventBus from '@/utils/eventBus'
import DashboardLayout from '~/components/Layout.vue'
import useGlobalStateStore from '@/store/globalState'
import useSupervisorGlobalState from '@/store/supervisorGlobalState'
import { useUsersStore } from '@/store/users'
import { getMqttCredentials, getMqttCredentialsForReconnection } from '~~/utils/mqtt'
import { useAuthStore } from '@/store/auth'
import { useNotificationStore } from '~~/store/notifications'

const authStore = useAuthStore()
authStore.readToken()
if (authStore.user.userData.role === 'user') {
  const globalState = useGlobalStateStore()
  await globalState.init().catch(() => {
    Swal.fire({
      icon: 'error',
      title: 'Requiere iniciar sesión',
      text: 'Debe iniciar sesión para acceder a esta página'
    })
    window.location.reload()
  })
} else if (authStore.user.userData.role === 'supervisor') {
  const supervisorGlobalState = useSupervisorGlobalState()
  await supervisorGlobalState.init().catch(() => {
    Swal.fire({
      icon: 'error',
      title: 'Requiere iniciar sesión',
      text: 'Debe iniciar sesión para acceder a esta página'
    })
    window.location.reload()
  })
}
const userStore = useUsersStore()
const client = ref(null)
const options = ref({
  host: config.MQTT_HOST,
  port: config.MQTT_PORT,
  prefix: config.MQTT_PREFIX,
  username: '',
  password: '',
  clientId:
    'web_' + userStore?.me?.name + '_' + Math.floor(Math.random() * 1000000 + 1),
  endpoint: '/mqtt',
  keepalive: 60,
  reconnectPeriod: 5000,
  connectTimeout: 5000,
  clean: true
})
onMounted(() => {
  setTimeout(() => {
    startMqttClient()
  }, 2000)
})

onUnmounted(() => {
  eventBus.off('mqtt-send')
})

const connectUrl =
  options.value.prefix +
  options.value.host
const startMqttClient = () => {
  getMqttCredentials().then((res) => {
    options.value.username = res.username
    options.value.password = res.password
    // ex topic: "userid/did/variableId/sdata"
    const deviceSubscribeTopic = userStore.me.plantId + '/+/+/sdata'
    const notifSubscribeTopic = userStore.me.plantId + '/+/+/notif'

    try {
      client.value = mqtt.connect(connectUrl, options.value)
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Error al conectar con el servidor MQTT'
      })
    }

    // MQTT CONNECTION SUCCESS
    client.value.on('connect', () => {
    // SDATA SUBSCRIBE
      client.value.subscribe(deviceSubscribeTopic, { qos: 0 }, (err) => {
        if (err) {
          console.log('Error in DeviceSubscription')
        }
      })

      // NOTIF SUBSCRIBE
      client.value.subscribe(notifSubscribeTopic, { qos: 0 }, (err) => {
        if (err) {
          console.log('Error in NotifSubscription')
        }
      })
    })

    client.value.on('error', (error) => {
      console.log('Connection failed', error)
    })

    client.value.on('reconnect', (error) => {
      console.log('reconnecting:', error)
      getMqttCredentialsForReconnection().then((res) => {
        client.value.options.username = res.username
        client.value.options.password = res.password
      })
    })

    client.value.on('disconnect', (error) => {
      console.log('MQTT disconnect EVENT FIRED:', error)
    })

    client.value.on('message', (topic, message) => {
      const topicArray = topic.split('/')
      const msgType = topicArray[3]
      if (msgType === 'notif') {
        ElNotification({
          title: 'Anomalia Detectada',
          message: message.toString(),
          type: 'warning'
        })
        useNotificationStore().getNotifications()
      } else if (msgType === 'sdata') {
        eventBus.emit(topic, JSON.parse(message.toString()))
      }
    })
    eventBus.on('mqtt-send', (toSend) => {
      client.value.publish(toSend.topic, JSON.stringify(toSend.payload))
    })
  }).catch(() => {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Error al conectar con el servidor MQTT'
    })
    window.location.reload()
  })
}
</script>
