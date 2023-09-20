import { utils, write } from 'xlsx';
import config from './config';
import { useAuthStore } from '~~/store/auth';

const randomCharacters = (length: number) => {
  const characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = ('0' + (date.getMonth() + 1)).slice(-2);
  const day = ('0' + date.getDate()).slice(-2);
  const hours = ('0' + date.getHours()).slice(-2);
  const minutes = ('0' + date.getMinutes()).slice(-2);
  const seconds = ('0' + date.getSeconds()).slice(-2);

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

const getTimeAgo = (seconds: number) => {
  if (seconds < 0) {
    seconds = 0;
  }
  if (seconds < 59) {
    return seconds.toFixed() + ' segundos';
  }
  if (seconds > 59 && seconds <= 3600) {
    seconds = seconds / 60;
    return seconds.toFixed() + ' minutos';
  }
  if (seconds > 3600 && seconds <= 86400) {
    seconds = seconds / 3600;
    return seconds.toFixed() + ' horas';
  }
  if (seconds > 86400) {
    seconds = seconds / 86400;
    return seconds.toFixed() + ' dias';
  }
};

// UNIX to Date
const unixToDate = (ms: string) => {
  const d = new Date(parseInt(ms));
  const yyyy = d.getFullYear();
  const mm = ('0' + (d.getMonth() + 1)).slice(-2); // Months are zero based. Add leading 0.
  const dd = ('0' + d.getDate()).slice(-2); // Add leading 0.
  const hh = d.getHours();
  let h = hh;
  const min = ('0' + d.getMinutes()).slice(-2); // Add leading 0.
  let ampm = 'AM';
  let time = '';

  if (hh > 12) {
    h = hh - 12;
    ampm = 'PM';
  } else if (hh === 12) {
    h = 12;
    ampm = 'PM';
  } else if (hh === 0) {
    h = 12;
  }

  // ie: 2013-02-18, 8:35 AM
  time = dd + '/' + mm + '/' + yyyy + ', ' + h + ':' + min + ' ' + ampm;

  return time;
};

interface Message {
  name: string;
  email: string;
  message: string;
  business: string;
  topic: string;
}

const sendMessage = async (message: Message) => {
  await useFetch(`${config.BASE_URL_API}/contact-form`, {
    method: 'POST',
    headers: {
      token: useAuthStore().user.token,
    },
    body: message,
  });
};

interface TableData {
  _id: string;
  dId: string;
  variableFullName: string;
  value: number;
  unit: string;
  time: string;
}

const downloadFile = (data: TableData[], average: TableData[]) => {
  try {
    // Convertir datos a formato XLSX
    const newTableData = data.map((obj: TableData) => {
      const { _id, dId, variableFullName, value, unit, time, ...rest } = obj;
      return {
        Id: _id,
        Id_de_Dispositivo: dId,
        Variable: variableFullName,
        Valor: value,
        Unidad: unit,
        Fecha: time,
        ...rest,
      };
    });

    const newTableAverage = average.map((obj) => {
      const { _id, dId, variableFullName, value, unit, time, ...rest } = obj;
      return {
        Id: _id,
        Id_de_Dispositivo: dId,
        Variable: variableFullName,
        Valor: value,
        Unidad: unit,
        Fecha: time,
        ...rest,
      };
    });

    // Convertir datos a XLSX
    const worksheet1 = utils.json_to_sheet(newTableData);
    const worksheet2 = utils.json_to_sheet(newTableAverage);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, worksheet1, 'Caudal Instantaneo');
    utils.book_append_sheet(workbook, worksheet2, 'Caudal Diario');
    const xlsxData = write(workbook, {
      type: 'array',
      bookType: 'xlsx',
    });
    // Descargar archivo XLSX
    const blob = new Blob([xlsxData], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = `Historico_${newTableData[0].Id_de_Dispositivo}_${newTableData[0].Variable}.xlsx`;
    link.click();
  } catch (error) {
    console.log(error);
  }
};

export {
  randomCharacters,
  formatDate,
  getTimeAgo,
  unixToDate,
  sendMessage,
  downloadFile,
};
