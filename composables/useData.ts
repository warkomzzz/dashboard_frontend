import { storeToRefs } from 'pinia';
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/vue-query';
import { useAuth } from './useAuth';
import { Device } from '@/interfaces/device';
import type { HistoryData, Average } from '@/interfaces/data';
import { useDataStore } from '~~/store/datas';
import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

const { user, logout } = useAuth();

interface FetchDataParams {
  dId: string;
  variable: string;
  chartTime: string;
}

const fetchHistory = async (
  startTime: Date,
  endTime: Date,
  dId: string,
  variable: string,
): Promise<HistoryData> => {
  const res = await $fetch<HistoryData>(
    `${config.BASE_URL_API}/datas/users/report`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
      params: {
        startTime: startTime.getTime(),
        endTime: endTime.getTime(),
        dId,
        variable,
      },
    },
  );
  return res;
};

const formatDataFetched = (res: {
  average: Average[];
  data: {
    _id: any;
    dId: string;
    variableFullName: string;
    value: number;
    unit: string;
    time: string;
  }[];
}) => {
  try {
    const tableAverage: Average[] = res.average ?? [];
    const tableData = res?.data;
    tableAverage.forEach((element, index) => {
      tableAverage[index].time = new Date(
        new Date(element.time).getTime() +
        new Date().getTimezoneOffset() * 60 * 1000 * 1,
      ).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
      tableAverage[index].value = Number(element.value.toFixed(2));
      tableAverage[index]._id = index;
    });

    if (tableData.length === 0) {
      Toastify({
        duration: 5000,
        position: 'center',
        gravity: 'top',
        node: (() => {
          const div = document.createElement('div');

          div.innerHTML = `
          <div class="flex flex-col>
            <div class="flex flex-row">
              <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-alert-triangle-filled" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M12 1.67c.955 0 1.845 .467 2.39 1.247l.105 .16l8.114 13.548a2.914 2.914 0 0 1 -2.307 4.363l-.195 .008h-16.225a2.914 2.914 0 0 1 -2.582 -4.2l.099 -.185l8.11 -13.538a2.914 2.914 0 0 1 2.491 -1.403zm.01 13.33l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm-.01 -7a1 1 0 0 0 -.993 .883l-.007 .117v4l.007 .117a1 1 0 0 0 1.986 0l.007 -.117v-4l-.007 -.117a1 1 0 0 0 -.993 -.883z" stroke-width="0" fill="currentColor" />
              </svg>
              <div class="flex flex-col ml-4">
                <span class="font-bold ">No hay datos</span>
                <span class="text-sm">No hay datos para mostrar</span>
              </div>
            </div>
          </div>
          `;
          return div;
        })(),
        style: {
          borderRadius: '10px',
          background: 'linear-gradient(to right, #ff8600, #ffa400)',
        }
      }).showToast();
    }
    const datas = res.data.flatMap((element) => {
      return {
        y: +element?.value.toFixed(2),
        x: new Intl.DateTimeFormat('es-CL', {
          timeStyle: 'short',
          dateStyle: 'short',
        }).format(new Date(element.time)),
      };
    });

    res.data?.forEach((element, index) => {
      tableData[index].time = new Date(
        new Date(element.time).getTime(),
      ).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      tableData[index].value = Number(element.value.toFixed(2));
      tableData[index]._id = index;
    });
    return {
      datas,
      tableAverage,
      tableData,
    };
  } catch (error) {
    Toastify({
      duration: 5000,
      node: (() => {
        const div = document.createElement('div');
        div.innerHTML = `
        <div class="flex flex-col">
          <div class="flex flex-row">
          <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-alert-circle-filled" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm.01 13l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm-.01 -8a1 1 0 0 0 -.993 .883l-.007 .117v4l.007 .117a1 1 0 0 0 1.986 0l.007 -.117v-4l-.007 -.117a1 1 0 0 0 -.993 -.883z" stroke-width="0" fill="currentColor" />
        </svg>
            <div class="flex flex-col ml-2">
              <span class="font-bold ">Error al obtener datos</span>
              <span class="text-sm">Hubo un error obteniendo los datos</span>
            </div>
          </div>
        </div>
        `;
        return div;
      })(),
      style: {
        borderRadius: '10px',
        background: 'linear-gradient(to right, #ff5f6d, #ffc371',
      },
    }).showToast();
  }
};

export const useData = () => {
  const store = useDataStore();

  const { data } = storeToRefs(store);
  const queryClient = useQueryClient();
  const historyData = useMutation({
    mutationFn: (data: {
      startTime: Date;
      endTime: Date;
      dId: string;
      variable: string;
    }) => fetchHistory(data.startTime, data.endTime, data.dId, data.variable),
    onSuccess: (data) => {
      store.setData(formatDataFetched(data));
      queryClient.invalidateQueries({
        queryKey: ['data'],
        exact: false,
      });

      queryClient.refetchQueries(['data'], {
        exact: false,
      });

      queryClient.setQueryData(['data'], data);
    },
    onSettled: () => {
      // Cuando termina con error o successs
    },
  });

  const fetchData = async (params: FetchDataParams) => {
    const res = await $fetch(`${config.BASE_URL_API}/data`, {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
      params,
    });
    return res;
  };

  return {
    fetchData,
    data,
    fetchHistory: historyData,
  };
};
