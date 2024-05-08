import { utils, write, type Sheet } from 'xlsx'
import config from './config'
import type { Average, TableData } from '~/interfaces/data'
import type { ContactForm } from '~/interfaces/auth'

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

async function sendMessage(message: ContactForm) {
  const { token } = useAuth()

  await useFetch(`${config.BASE_URL_API}/email/contact`, {
    method: 'POST',
    headers: {
      Authorization: token.value!,
    },
    body: message,
  })
}

function autoSizeColumns(sheet: Sheet) {
  const range = utils.decode_range(sheet['!ref']!);
  const cols = new Array(range.e.c + 1).fill({width:0});
  const rows = new Array(range.e.r + 1).fill(null);
  for (let R = range.s.r; R <= range.e.r; ++R) {
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const cell = sheet[utils.encode_cell({r: R, c: C})];
      if (!cell) continue;
      const cellText = utils.format_cell(cell);
      const cellWidth = Math.max(cellText.length, cols[C].width);
      if (cellWidth > cols[C].width + 5) {
        cols[C] = {width: cellWidth};
      }
    }
  }
  sheet['!cols'] = cols;
  return sheet;
}

function downloadFile(data: TableData[], average: Average[]) {
  const toast = useToast()
  try {
    if (!data && !average)
      throw new Error('No hay datos para descargar')

    const newTableData = data.map((obj: TableData) => {
      const { id, dId, variableFullName, value, unit, createdAt, totalizator } = obj
      return {
        Id: id,
        Id_de_Dispositivo: dId,
        Variable: variableFullName,
        Valor: value,
        Unidad: unit,
        Totalizador: totalizator,
        Fecha: createdAt,
      }
    })

    const newTableAverage = average.map((obj: Average) => {
      const { id, dId, variableFullName, value, unit, createdAt, totalizator } = obj
      return {
        Id: id,
        Id_de_Dispositivo: dId,
        Variable: variableFullName,
        Valor: value,
        Unidad: unit,
        Totalizator: totalizator,
        Fecha: createdAt,
      }
    })

    // Convertir datos a XLSX
    const worksheet1 = autoSizeColumns(utils.json_to_sheet(newTableData))

    const worksheet2 = autoSizeColumns(utils.json_to_sheet(newTableAverage))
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
    toast.add({
      title: 'Error',
      description: 'No se pudo descargar el archivo',
      icon: 'i-heroicons-solid-exclamation',
      color: 'red',
      timeout: 5000,
    })
  }
}

export { getTimeAgo, sendMessage, downloadFile }
