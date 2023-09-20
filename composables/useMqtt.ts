import Swal from 'sweetalert2';
import { connect, MqttClient } from 'mqtt-browser';
import { getMqttCredentials } from '@/utils/mqtt';
import eventBus from '@/utils/eventBus';
import config from '@/utils/config';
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

export const useMqtt = () => {
  const connection = ref<Connection>({
    host: config.MQTT_HOST,
    port: 8083,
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

  const retryTimes = ref(0);

  const client = ref<MqttClient>();

  const connectUrl = `${connection.value.prefix}${connection.value.host}:${connection.value.port}/mqtt`;
  const startMqttClient = async () => {
    try {
      const credentials: any = await getMqttCredentials();
      connection.value = {
        ...connection.value,
        username: credentials.username,
        password: credentials.password,
      };
      client.value = connect(connectUrl, connection.value);

      // MQTT CONNECTION SUCCESS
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
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Error al conectar con el servidor MQTT',
      });
    }

    function handleOnReConnect() {
      console.log('reconnecting');
      retryTimes.value += 1;
      const MAX_RETRY_TIMES = 5;
      if (retryTimes.value > MAX_RETRY_TIMES) {
        try {
          client.value!.end();
          startMqttClient();
        } catch (error) {
          console.log('error', error);
        }
      }
    }
  };

  return { startMqttClient, client };
};
