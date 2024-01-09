import { utils, write } from 'xlsx'
import config from './config'
import type { Average, TableData } from '~/interfaces/data'

function getTimeAgo(seconds: number) {
  if (seconds < 0)
    seconds = 0

  if (seconds < 59)
    return `${seconds.toFixed()} segundos`

  if (seconds > 59 && seconds <= 3600) {
    seconds = seconds / 60
    return `${seconds.toFixed()} minutos`
  }
  if (seconds > 3600 && seconds <= 86400) {
    seconds = seconds / 3600
    return `${seconds.toFixed()} horas`
  }
  if (seconds > 86400) {
    seconds = seconds / 86400
    return `${seconds.toFixed()} dias`
  }
}

interface Message {
  name: string
  email: string
  message: string
  subject: string
  topic: string
}

async function sendMessage(message: Message) {
  const { user } = useAuth()

  await useFetch(`${config.BASE_URL_API}/auth/contact`, {
    method: 'POST',
    headers: {
      token: user.value.token,
    },
    body: message,
  })
}

function downloadFile(data: TableData[], average: Average[]) {
  const { $toast } = useNuxtApp()
  try {
    if (!data || !average || data.length === 0 || average.length === 0)
      throw new Error('No hay datos para descargar')

    const newTableData = data.map((obj: TableData) => {
      const { _id, dId, variableFullName, value, unit, time, totalizator, ...rest } = obj
      return {
        Id: _id,
        Id_de_Dispositivo: dId,
        Variable: variableFullName,
        Valor: value,
        Unidad: unit,
        Totalizador: totalizator,
        Fecha: time,
        ...rest,
      }
    })

    const newTableAverage = average.map((obj: Average) => {
      const { _id, dId, variableFullName, value, unit, time, totalizator, ...rest } = obj
      return {
        Id: _id,
        Id_de_Dispositivo: dId,
        Variable: variableFullName,
        Valor: value,
        Unidad: unit,
        Totalizator: totalizator,
        Fecha: time,
        ...rest,
      }
    })

    // Convertir datos a XLSX
    const worksheet1 = utils.json_to_sheet(newTableData)
    const worksheet2 = utils.json_to_sheet(newTableAverage)
    const workbook = utils.book_new()
    utils.book_append_sheet(workbook, worksheet1, 'Valor Instantaneo')
    utils.book_append_sheet(workbook, worksheet2, 'Valor Diario')
    const xlsxData = write(workbook, {
      type: 'array',
      bookType: 'xlsx',
    })
    // Descargar archivo XLSX
    const blob = new Blob([xlsxData], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    })
    const link = document.createElement('a')
    link.href = window.URL.createObjectURL(blob)
    link.download = `Historico_${newTableData[0].Id_de_Dispositivo}_${newTableData[0].Variable}.xlsx`
    link.click()
  }
  catch (error: any) {
    $toast({
      text: error.message,
      duration: 3000,
      gravity: 'top',
      position: 'center',
      close: true,
      style: {
        borderRadius: '10px',
        background: 'linear-gradient(to right, #ff5f6d, #ffc371',
      },
      stopOnFocus: true,
    })
  }
}

export { getTimeAgo, sendMessage, downloadFile }
