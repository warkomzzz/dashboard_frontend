import Swal from 'sweetalert2';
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
      tableData.value = res.data;
      tableAverage.value = res.average;
      /* this.chartOptions.series[0].name =
            res?.data[0]?.variableFullName + ' ' + res?.data[0]?.unit */
      tableAverage.value = res?.average;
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
        Swal.fire({
          title: 'No hay datos',
          text: 'No se encontraron datos para los filtros seleccionados',
          icon: 'warning',
          footer: 'En la tabla se muestran los datos promedio por día',
          confirmButtonText: 'Aceptar',
        });
      }
      return res;
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: 'Error al obtener los datos',
        icon: 'error',
        confirmButtonText: 'Aceptar',
      }).then(() => {
        console.log(error);
      });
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
