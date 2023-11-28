import { io } from 'socket.io-client';
import config from '@/utils/config';
import { useAuth } from '@/composables/useAuth';
import eventBus from '@/utils/eventBus';
import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';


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

  socket.on(`${user.value.userData.plantId}/sdata`, (data: Data | Data[]) => {
    if (Array.isArray(data) && data.length > 1)
      eventBus.emit(`${data[0].plantId}/${data[0].dId}/multi/sdata`, data);
    else if(!Array.isArray(data)) {
      eventBus.emit(`${data.plantId}/${data.dId}/${data.variable}/sdata`, data);
      eventBus.emit(`${data.plantId}/${data.dId}/${data.variable}/actdata`, data);
    }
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
      Toastify({
        duration: 5000,
        node: (() => {
          const node = document.createElement('div');
          node.innerHTML = `
          <div class="flex flex-col>
          <div class="flex flex-row">
            <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-alert-triangle-filled" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M12 1.67c.955 0 1.845 .467 2.39 1.247l.105 .16l8.114 13.548a2.914 2.914 0 0 1 -2.307 4.363l-.195 .008h-16.225a2.914 2.914 0 0 1 -2.582 -4.2l.099 -.185l8.11 -13.538a2.914 2.914 0 0 1 2.491 -1.403zm.01 13.33l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm-.01 -7a1 1 0 0 0 -.993 .883l-.007 .117v4l.007 .117a1 1 0 0 0 1.986 0l.007 -.117v-4l-.007 -.117a1 1 0 0 0 -.993 -.883z" stroke-width="0" fill="currentColor" />
            </svg>
            <div class="flex flex-col ml-4">
              <span class="font-bold ">Anomalia Detectada</span>
              <span class="text-sm">El dispositivo ${data.alarm.dId} ha detectado una anomalia.</span>
            </div>
          </div>
        </div>
          `;
          return node;
        })(),
        position: 'center',
        gravity: 'top',
        style: {
          borderRadius: '10px',
        }
      }).showToast();
    },
  );

  return { socket };
};
