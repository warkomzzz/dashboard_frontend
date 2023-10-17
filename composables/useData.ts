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
      return ElNotification({
        title: 'No se encontraron datos',
        message: 'No se encontraron datos para los filtros seleccionados',
        type: 'warning',
      });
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
    ElNotification({
      title: 'Error al obtener datos',
      message: 'Hubo un error obteniendo los datos',
      type: 'error',
    });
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
