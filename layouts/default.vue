<template>
  <el-config-provider :locale="es">
    <DashboardLayout>
      <slot />
    </DashboardLayout>
  </el-config-provider>
</template>

<script setup lang="ts">
import 'element-plus/theme-chalk/dark/css-vars.css'
import { ElNotification } from 'element-plus'
import es from 'element-plus/dist/locale/es.mjs'
import { connect } from 'mqtt-browser'
import Swal from 'sweetalert2'
import config from '../utils/config'
import { useAuth } from '../composables/useAuth'
import eventBus from '@/utils/eventBus'
import DashboardLayout from '~/components/Layout.vue'
import {
  getMqttCredentials,
  getMqttCredentialsForReconnection,
} from '~~/utils/mqtt'

useGlobal()

const { user } = useAuth()
const client = ref()
const retryTimes = ref(0)
const options = ref({
  host: config.MQTT_HOST,
  port: config.MQTT_PORT,
  prefix: config.MQTT_PREFIX,
  username: '',
  password: '',
  clientId:
    'web_' +
    user.value.userData.name +
    '_' +
    Math.floor(Math.random() * 1000000 + 1),
  endpoint: '/mqtt',
  clean: true,
  connectTimeout: 30 * 1000, // ms
  reconnectPeriod: 5000, // ms
})
onMounted(() => {
  setTimeout(() => {
    startMqttClient()
  }, 2000)
})

onUnmounted(() => {
  eventBus.off('mqtt-send')
})

const connectUrl = options.value.prefix + options.value.host
const startMqttClient = () => {
  getMqttCredentials()
    .then((res) => {
      options.value.username = res.username
      options.value.password = res.password
      // ex topic: "userid/did/variableId/sdata"
      const deviceSubscribeTopic = user.value.userData.plantId + '/+/+/sdata'
      const notifSubscribeTopic = user.value.userData.plantId + '/+/+/notif'

      try {
        retryTimes.value = 0
        client.value = connect(connectUrl, options.value)
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Error al conectar con el servidor MQTT',
        })
      }

      // MQTT CONNECTION SUCCESS
      client.value.on('connect', () => {
        // SDATA SUBSCRIBE
        client.value.subscribe(
          deviceSubscribeTopic,
          { qos: 0 },
          (err: string) => {
            if (err) {
              console.log('Error in DeviceSubscription')
            }
          }
        )

        // NOTIF SUBSCRIBE
        client.value.subscribe(
          notifSubscribeTopic,
          { qos: 0 },
          (err: string) => {
            if (err) {
              console.log('Error in NotifSubscription')
            }
          }
        )
      })

      client.value.on('error', (error: string) => {
        console.log('Connection failed', error)
      })

      client.value.on('reconnect', () => {
        console.log('reconnecting: ', retryTimes.value)
        getMqttCredentialsForReconnection().then((res) => {
          client.value.options.username = res.username
          client.value.options.password = res.password
        })
        handleReconnection()
      })

      client.value.on('disconnect', (error: string) => {
        console.log('MQTT disconnect EVENT FIRED:', error)
      })

      client.value.on('message', (topic: string, message: string) => {
        const topicArray = topic.split('/')
        const msgType = topicArray[3]
        if (msgType === 'notif') {
          ElNotification({
            title: 'Anomalia Detectada',
            message: message.toString(),
            type: 'warning',
          })
        } else if (msgType === 'sdata') {
          eventBus.emit(topic, JSON.parse(message.toString()))
        }
      })
      eventBus.on('mqtt-send', (toSend) => {
        client.value.publish(toSend.topic, JSON.stringify(toSend.payload))
      })
    })
    .catch(() => {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Error al conectar con el servidor MQTT',
      }).then(() => {
        window.location.reload()
      })
    })
}

const handleReconnection = () => {
  retryTimes.value++
  if (retryTimes.value > 5) {
    try {
      client.value.end()
    } catch (error) {
      startMqttClient()
    }
  }
}
</script>
