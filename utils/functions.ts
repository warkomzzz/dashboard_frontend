import { utils, write } from 'xlsx';
import config from './config';
import { useAuthStore } from '~/stores/auth';
import { createPinia } from 'pinia';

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

interface Message {
  name: string;
  email: string;
  message: string;
  subject: string;
  topic: string;
}



const sendMessage = async (message: Message) => {

  const pinia = createPinia();
  const store = useAuthStore(pinia);

  await useFetch(`${config.BASE_URL_API}/auth/contact`, {
    method: 'POST',
    headers: {
      token: store.user.token,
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

export { getTimeAgo, sendMessage, downloadFile };
