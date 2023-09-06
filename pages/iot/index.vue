<script setup lang="ts">
import draggabble from 'vuedraggable'
import { IconDragDrop } from '@tabler/icons-vue'
import { connect, MqttClient } from 'mqtt-browser'
import Swal from 'sweetalert2'
import { Widget } from '@/interfaces/device'
import { useDevice } from '@/composables/useDevice'
import rtnumberchart from '@/components/iot/widgets/charts/AdminChart.vue'
import MultiChart from '@/components/iot/widgets/charts/MultiChart.vue'
import indicatorWidget from '@/components/iot/widgets/indicator/IndicatorWidget.vue'
import SwitchWidget from '@/components/iot/widgets/switch/SwitchWidget.vue'
import ButtonWidgetComponent from '@/components/iot/widgets/button/ButtonWidgetComponent.vue'
import CardContainer from '@/components/shared/CardContainer.vue'
import { useAuth } from '@/composables/useAuth'

definePageMeta({
  layout: 'iot',
  middleware: ['authentication', 'has-iot'],
})

useHead({
  title: 'IoT',
  meta: [
    {
      name: 'description',
      content:
        'En esta pagina podrá visualizar su servicio de telemetria contratado en tiempo real',
    },
    {
      name: 'keywords',
      content: 'Telemetría, electrónica, IoT, ingelsa chile',
    },
  ],
})

const { user } = useAuth()
const { deviceSelected } = useDevice()
const array = ref<Widget[]>()

onMounted(() => {
  startMqttClient()
})

onUnmounted(() => {
  eventBus.off('mqtt-send')
  client.value!.end(false, () => {
    console.log('MQTT client disconnected')
  })
})

watch(
  () => deviceSelected.value?.template.widgets,
  () => {
    array.value = deviceSelected.value?.template.widgets.filter((w) => !w.multi)
  },
  { immediate: true }
)

const fixWidget = (widget: Widget) => {
  const widgetCopy = JSON.parse(JSON.stringify(widget))
  widgetCopy.selectedDevice.dId = deviceSelected.value?.dId
  widgetCopy.selectedDevice.name = deviceSelected.value?.name
  widgetCopy.selectedDevice.plantId = deviceSelected.value?.plantId

  if (
    widgetCopy.widget === 'numberchart' ||
    widgetCopy.widget === 'multinumberchart'
  ) {
    widgetCopy.demo = false
  }

  return widgetCopy
}

interface Connection {
  host: string
  port: any
  prefix: string
  username: string
  password: string
  endpoint: string
  clean: boolean
  connectTimeout: number
  reconnectPeriod: number
  clientId: string
}

const connection = ref<Connection>({
  host: config.MQTT_HOST,
  port: config.MQTT_PORT,
  prefix: config.MQTT_PREFIX,
  username: '',
  password: '',
  endpoint: '/mqtt',
  clean: true,
  connectTimeout: 4000,
  reconnectPeriod: 4000,
  clientId: `web_${user.value.userData.name}_${Math.random()
    .toString(16)
    .substring(2, 8)}`,
})

const retryTimes = ref(0)
const screens = [
  {
    name: 'Pantalla 1',
    value: '1',
  },
  {
    name: 'Pantalla 2',
    value: '2',
  },
  {
    name: 'Pantalla 3',
    value: '3',
  },
  {
    name: 'Pantalla 4',
    value: '4',
  }
]
const client = ref<MqttClient>()

const connectUrl = `${connection.value.prefix}${connection.value.host}`
const startMqttClient = async () => {
  try {
    const credentials: any = await getMqttCredentials()
    connection.value = {
      ...connection.value,
      username: credentials.username,
      password: credentials.password,
    }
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
      client.value!.publish(toSend.topic, toSend.payload.value)
    })
  } catch (error) {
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

const { socket } = useSocket()

onUnmounted(() => {
  socket.disconnect()
})

</script>

<template>
  <div class="w-full flex flex-col">
    <div v-if="user.userData.barco" class="bg-white dark:bg-darkCard mb-4 p-2 rounded-xl">
      <el-select
        filterable
        placeholder="Seleccione Pantalla"
        class="w-full"
      >
        <el-option
          v-for="item in screens"
          :key="item.value"
          :label="item.name"
          :value="item"
        />
      </el-select>
    </div>
    <draggabble
      v-model="array"
      tag="div"
      class="w-full grid grid-cols-2 sm:grid-cols-9 xl:grid-cols-12 auto-rows-auto gap-4"
      item-key="variable"
      handle=".handle"
    >
      <template #item="{ element: widget }">
        <div
          class="relative"
          :class="
            widget.widget === 'numberchart' ||
            widget.widget === 'multinumberchart'
              ? 'col-span-4 row-span-3'
              : widget.widget === 'gauge' || widget.widget === 'level'
              ? 'col-span-4 sm:col-span-3  xl:col-span-3 row-span-2'
              : widget.widget === 'button' || widget.widget === 'value'
              ? 'col-span-4 sm:col-span-2 row-span-1'
              : widget.widget === 'video'
              ? 'col-span-2 xl:col-start-2 xl:col-span-4'
              : null
          "
        >
          <IconDragDrop class="handle absolute top-3 left-3 z-50 cursor-move" />
          <rtnumberchart
            v-if="widget.widget === 'numberchart'"
            :config="fixWidget(widget)"
          />
          <MultiChart
            v-if="widget.widget === 'multinumberchart'"
            :config="fixWidget(widget)"
            :widgets="widget.array"
          />
          <IotWidgetsGaugeWidget
            v-if="widget.widget === 'gauge'"
            :config="fixWidget(widget)"
          />
          <IotWidgetsChartsLevelChart
            v-if="widget.widget === 'level'"
            :config="fixWidget(widget)"
          />
          <IotWidgetsValueWidget
            v-if="widget.widget === 'value'"
            :config="fixWidget(widget)"
          />
          <indicatorWidget
            v-if="widget.widget === 'indicator'"
            :config="fixWidget(widget)"
          />
          <SwitchWidget v-if="widget.widget === 'switch'" :config="widget" />
          <ButtonWidgetComponent
            v-if="widget.widget === 'button'"
            :config="fixWidget(widget)"
          />
          <IotWidgetsVideoWidget
            v-if="widget.widget === 'video'"
            :config="fixWidget(widget)"
          />
        </div>
      </template>
      >
    </draggabble>
  </div>
</template>
