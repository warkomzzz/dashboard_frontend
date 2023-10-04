import { useAuth } from './useAuth';
import { Device } from '@/interfaces/device';
import type { HistoryData, Average } from '@/interfaces/data';

const { user, logout } = useAuth();

interface FetchDataParams {
  dId: string;
  variable: string;
  chartTime: string;
}

export const useData = () => {
  const tableData = ref<Average[]>([]);
  const tableAverage = ref<Average[]>([]);

  const fetchHistory = async (
    endpoint: string,
    device: Device,
    startTime: Date,
    endTime: Date,
    variable: string,
  ) => {
    try {
      const res = await $fetch<HistoryData>(
        `${config.BASE_URL_API}${endpoint}`,
        {
          headers: {
            Authorization: `Bearer ${user.value.token}`,
          },
          params: {
            startTime: startTime.getTime(),
            endTime: endTime.getTime(),
            dId: device.dId,
            variable,
          },
        },
      );
      tableAverage.value = res.average ?? [];
      tableData.value = res?.data;
      tableAverage.value.forEach((element, index) => {
        tableAverage.value[index].time = new Date(
          new Date(element.time).getTime() +
            new Date().getTimezoneOffset() * 60 * 1000 * 1,
        ).toLocaleDateString('es-ES', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        });
        tableAverage.value[index].value = Number(element.value.toFixed(2));
        tableAverage.value[index]._id = index;
      });
      if (tableData.value.length === 0) {
        ElNotification({
          title: 'No se encontraron datos',
          message: 'No se encontraron datos para los filtros seleccionados',
          type: 'warning'
        })
      }
      return res;
    } catch (error) {
      ElNotification({
        title: 'Error al obtener datos',
        message: 'Hubo un error obteniendo los datos',
        type: 'error'
      })
    }
  };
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
    fetchHistory,
    tableData,
    tableAverage,
  };
};
