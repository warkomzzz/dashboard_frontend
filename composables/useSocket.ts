import { ElNotification } from 'element-plus';
import { io } from 'socket.io-client';
import config from '@/utils/config';
import { useAuth } from '@/composables/useAuth';
import eventBus from '@/utils/eventBus';

const { user } = useAuth();

interface Data {
  plantId: string;
  dId: string;
  variable: string;
  value: number;
  deviceName: string;
}

export const useSocket = () => {
  const socket = io(config.BASE_URL, {
    extraHeaders: {
      authorization: `${user.value.token}`,
    },
  });

  socket.on('connect', () => {
    console.log('Connected');
  });

  socket.on(`${user.value.userData.plantId}/sdata`, (data: Data) => {
    if (data.length > 1)
      eventBus.emit(`${data[0].plantId}/${data[0].dId}/multi/sdata`, data);
    eventBus.emit(`${data.plantId}/${data.dId}/${data.variable}/sdata`, data);
    eventBus.emit(`${data.plantId}/${data.dId}/${data.variable}/actdata`, data);
  });

  socket.on(`${user.value.userData.plantId}/stream`, (data: string) => {
    eventBus.emit(`${user.value.userData.plantId}/stream`, data);
  });

  socket.on('disconnect', () => {
    console.log('socket disconnected');
  });

  socket.on(
    `${user.value.userData.plantId}/notification`,
    (data: { alarm: any; value: number }) => {
      ElNotification({
        title: 'Anomalia Detectada',
        message: `El dispositivo ${data.alarm.dId} ha detectado una anomalia.`,
        type: 'warning',
      });
    },
  );

  return { socket };
};
