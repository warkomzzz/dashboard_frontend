import { storeToRefs } from 'pinia'
import {
  useMutation,
  useQueryClient,
} from '@tanstack/vue-query'
import type { Average, HistoryData, TableData } from '@/interfaces/data'
import { useDataStore } from '~/stores/datas'

interface FetchDataParams {
  dId: string
  variable: string
  chartTime: string
}

const toast = useToast()
const { token } = useAuth()

async function fetchHistory(startTime: Date, endTime: Date, dId: string, variable: string): Promise<HistoryData> {
  try {
    const res = await $fetch<HistoryData>(
      `${config.BASE_URL_API}/datas/users/report`,
      {
        headers: {
          Authorization: token.value!,
        },
        params: {
          startTime: new Date(startTime).getTime(),
          endTime: new Date(endTime).getTime(),
          dId,
          variable,
        },
      },
    )
    return res
  }
  catch (error) {
    return {} as HistoryData
  }
}
async function downloadFile(startTime: Date, endTime: Date, dId: string, variable: string) {
  try {
    const res = await $fetch(`${config.BASE_URL_API}/datas/users/report-excel`, {
      headers: {
        Authorization: token.value!
      },
      query: {
        startTime: new Date(startTime).getTime(),
          endTime: new Date(endTime).getTime(),
          dId,
          variable,
      },
      responseType: 'blob',
    })
    return res

  }
  catch (error: any) {
    toast.add({
      title: 'Error',
      description: 'No se pudo descargar el archivo',
      icon: 'i-heroicons-solid-exclamation',
      color: 'red',
      timeout: 5000,
    })
  }
}

function formatDataFetched(res: {
  average: Average[]
  data: TableData[]
}) {
  try {
    const tableAverage: Average[] = res.average ?? []
    const tableData = res?.data
    tableAverage.forEach((element, index) => {
      tableAverage[index].createdAt = `${new Date(
        new Date(element.createdAt).getTime()
          + new Date().getTimezoneOffset() * 60 * 1000 * 1,
      ).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      })} 23:59:59`
      tableAverage[index].value = Number(element.value.toFixed(2))
      tableAverage[index].id = index
    })

    if (!res.data || res.data.length === 0) {
      toast.add({
        title: 'No hay datos',
        description: 'No hay datos para mostrar',
        icon: 'i-heroicons-solid-exclamation',
        color: 'orange',
        timeout: 5000,
      })
      return
    }
    const datas = res.data.flatMap((element) => {
      return {
        y: +element?.value.toFixed(2),
        x: new Intl.DateTimeFormat('es-CL', {
          timeStyle: 'short',
          dateStyle: 'short',
        }).format(new Date(element.createdAt)),
      }
    })

    res.data.forEach((element, index) => {
      tableData[index].createdAt = new Date(
        new Date(element.createdAt).getTime(),
      ).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
      tableData[index].value = Number(element.value.toFixed(2))
      tableData[index].id = index
    })
    return {
      datas,
      tableAverage,
      tableData,
    }
  }
  catch (error) {
    toast.add({
      title: 'Error al obtener los datos',
      description: 'Hubo un error al obtener los datos',
      icon: 'i-heroicons-solid-exclamation',
      color: 'red',
      timeout: 5000,
    })
  }
}

export function useData() {
  const store = useDataStore()

  const { data } = storeToRefs(store)
  const queryClient = useQueryClient()
  const historyData = useMutation({
    mutationFn: (data: {
      startTime: Date
      endTime: Date
      dId: string
      variable: string
    }) => fetchHistory(data.startTime, data.endTime, data.dId, data.variable),
    onSuccess: async (data) => {
      await nextTick()
      store.setData(formatDataFetched(data))
      queryClient.invalidateQueries({
        queryKey: ['data'],
        exact: false,
      })

      queryClient.refetchQueries(['data'], {
        exact: false,
      })

      queryClient.setQueryData(['data'], data)
    },
    onSettled: () => {
      // Cuando termina con error o successs
    },
  })

  const fetchData = async (params: FetchDataParams) => {
    const res = await $fetch(`${config.BASE_URL_API}/data`, {
      headers: {
        Authorization: token.value!,
      },
      params,
    })
    return res
  }

  watch(data, (newData) => {
    store.setData(newData)
  }, { immediate: true })

  return {
    fetchData,
    data,
    fetchHistory: historyData,
    downloadFile,
  }
}
