<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'
import 'element-plus/theme-chalk/dark/css-vars.css'
import { connect } from 'mqtt'
import DashboardLayout from '@/components/iot/Layout.vue'
import { useAuth } from '@/composables/useAuth'
const { user } = useAuth()

onMounted(() => {
  startMqttClient()
})

onUnmounted(() => {
  eventBus.off('mqtt-send')
  client.value!.end(false, () => {
    console.log('MQTT client disconnected')
  })
})

const connection = ref<any>({
  username: 'user',
  password: '1234',
  clientId: `web_${user.value.userData.name}_${Math.random()
    .toString(16)
    .substr(2, 8)}`,
})

const retryTimes = ref(0)

const client = ref<any>()

const connectUrl = 'wss://b01cec7e.ala.us-east-1.emqxsl.com:8084/mqtt'

const startMqttClient = () => {
  try {
    /* const credentials: any = await getMqttCredentials() */
    client.value = connect(connectUrl, connection.value)

    // MQTT CONNECTION SUCCESS
    client.value.on('connect', () => {
      // SDATA SUBSCRIBE
      console.log('MQTT connected')
      client.value!.subscribe(`${user.value.userData.plantId}/+/+/indicator`, {
        qos: 0,
      })
    })

    client.value.on('error', (error: any) => {
      console.log('Connection failed', error)
    })

    client.value.on('reconnect', handleOnReConnect)

    client.value.on('disconnect', (error: any) => {
      console.log('MQTT disconnect EVENT FIRED:', error)
    })

    client.value.on('message', (topic: string, payload: any) => {
      const topicArray = topic.split('/')
      const plantId = topicArray[0]
      const dId = topicArray[1]
      const variable = topicArray[2]
      const value = JSON.parse(payload.toString())
      const deviceName = topicArray[3]

      const data = {
        plantId,
        dId,
        variable,
        value,
        deviceName,
      }
      eventBus.emit(
        `${data.plantId}/${data.dId}/${data.variable}/sdata`,
        data.value
      )
    })

    eventBus.on('mqtt-send', (toSend: any) => {
      console.log('toSend', toSend)
      client.value!.publish(toSend.topic, toSend.payload.value)
    })
  } catch (error) {
    console.log('error', error)
    console.log('Reconectando...')
  }

  function handleOnReConnect() {
    console.log('reconnecting')
    retryTimes.value += 1
    const MAX_RETRY_TIMES = 5
    if (retryTimes.value > MAX_RETRY_TIMES) {
      try {
        client.value!.end()
        startMqttClient()
      } catch (error) {
        console.log('error', error)
      }
    }
  }
}
</script>

<template>
  <el-config-provider :locale="es">
    <DashboardLayout>
      <slot />
    </DashboardLayout>
  </el-config-provider>
</template>
