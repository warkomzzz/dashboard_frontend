import Swal from 'sweetalert2'
import { Device } from '../interfaces/device'
import type { HistoryData, Average } from '../interfaces/data'
import { useAuth } from './useAuth'

const { user, logout } = useAuth()

interface FetchDataParams {
  dId: string
  variable: string
  chartTime: string
}

export const useData = () => {
  const tableData = ref<Average[]>([])
  const tableAverage = ref<Average[]>([])

  const fetchHistory = async (
    endpoint: string,
    device: Device,
    startTime: Date,
    endTime: Date,
    variable: string
  ): Promise<HistoryData> => {
    const { data, error } = await useFetch(
      `${config.BASE_URL_API}${endpoint}`,
      {
        headers: {
          token: user.value.token,
        },
        params: {
          startTime: startTime.getTime(),
          endTime: endTime.getTime(),
          dId: device.dId,
          variable,
        },
      }
    )
    if (data.value) {
      tableData.value = data.value.data
      tableAverage.value = data.value.average
      /* this.chartOptions.series[0].name =
          data.value?.data[0]?.variableFullName + ' ' + data.value?.data[0]?.unit */
      tableAverage.value = data.value?.average
      tableAverage.value.forEach((element, index) => {
        tableAverage.value[index].time = new Date(
          new Date(element.time).getTime() +
            new Date().getTimezoneOffset() * 60 * 1000 * 1
        ).toLocaleDateString('es-ES', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        })
        tableAverage.value[index].value = Number(element.value.toFixed(2))
        tableAverage.value[index]._id = index
      })
    }
    if (tableData.value.length === 0) {
      Swal.fire({
        title: 'No hay datos',
        text: 'No se encontraron datos para los filtros seleccionados',
        icon: 'warning',
        footer: 'En la tabla se muestran los datos promedio por día',
        confirmButtonText: 'Aceptar',
      })
    }
    if (error.value) {
      Swal.fire({
        title: 'Error',
        text: error.value.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
      }).then(() => {
        logout()
      })
    }
    return data.value as HistoryData
  }
  const fetchData = async (params: FetchDataParams) => {
    const { data, error } = await useFetch(`${config.BASE_URL_API}/data`, {
      headers: {
        token: user.value.token,
      },
      params,
    })
    if (error.value) throw new Error(error.value.message)
    return data.value
  }

  return {
    fetchData,
    fetchHistory,
    tableData,
    tableAverage,
  }
}
