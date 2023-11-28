<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs';
import 'element-plus/theme-chalk/dark/css-vars.css';
import { connect, MqttClient } from 'mqtt';
import DashboardLayout from '@/components/iot/Layout.vue';
import { useAuth } from '@/composables/useAuth';
const { user } = useAuth();

interface Connection {
  host: string;
  port: any;
  prefix: string;
  username: string;
  password: string;
  endpoint: string;
  clean: boolean;
  connectTimeout: number;
  reconnectPeriod: number;
  clientId: string;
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
});



const connecting = ref(false);
const client = ref({
  connected: false,
} as MqttClient);
const subscribedSuccess = ref(false);
const retryTimes = ref(0);

const initData = () => {
  client.value = {
    connected: false,
  } as MqttClient;
  retryTimes.value = 0;
  connecting.value = false;
  subscribedSuccess.value = false;
};

const handleOnReConnect = () => {
  retryTimes.value += 1;
  if (retryTimes.value > 5) {
    try {
      client.value.end();
      initData();
      startMqttClient();
      console.log('connection maxReconnectTimes limit, stop retry');
    } catch (error) {
      console.log('handleOnReConnect catch error:', error);
    }
  }
};

const connectUrl = `${connection.value.prefix}${connection.value.host}`;

const startMqttClient = () => {
  try {
    connecting.value = true;
    connection.value = {
      ...connection.value,
      username: user.value.userData.client.plants[0].username,
      password: user.value.userData.client.plants[0].password,
    };
    client.value = connect(connectUrl, connection.value);

    if (client.value.on) {
      connecting.value = false;
      client.value.on('connect', () => {
        // SDATA SUBSCRIBE
        console.log('MQTT connected');
        client.value!.subscribe(
          `${user.value.userData.plantId}/+/+/indicator`,
          {
            qos: 0,
          },
        );
      });
      client.value.on('error', (error: any) => {
        console.log('Connection failed', error);
      });

      client.value.on('reconnect', handleOnReConnect);

      client.value.on('disconnect', (error: any) => {
        console.log('MQTT disconnect EVENT FIRED:', error);
      });

      client.value.on('message', (topic: string, payload: any) => {
        const topicArray = topic.split('/');
        const plantId = topicArray[0];
        const dId = topicArray[1];
        const variable = topicArray[2];
        const value = JSON.parse(payload.toString());
        const deviceName = topicArray[3];

        const data = {
          plantId,
          dId,
          variable,
          value,
          deviceName,
        };
        eventBus.emit(
          `${data.plantId}/${data.dId}/${data.variable}/sdata`,
          data.value,
        );
      });

      eventBus.on('mqtt-send', (toSend: any) => {
        client.value!.publish(toSend.topic, toSend.payload.value);
      });
    }
  } catch (error) {
    connecting.value = false;
    console.log('Reconectando...');
  }
};

onMounted(() => {
  startMqttClient();
  document.documentElement.style.overflow = 'auto';
});

const { socket } = useSocket();

onUnmounted(() => {
  socket.disconnect();
  eventBus.off('mqtt-send');
  if (client.value.connected) {
    try {
      client.value!.end(false, () => {
        initData();
        console.log('MQTT client disconnected');
      });
    } catch (error) {
      console.log('Disconnected Failed');
    }
  }
});
</script>

<template>
  <el-config-provider :locale="es">
    <DashboardLayout>
      <slot />
    </DashboardLayout>
  </el-config-provider>
</template>
