import { defineStore } from 'pinia';

export const useDataStore = defineStore('data', () => {
  const data = ref<{ datas: any; tableAverage: any; tableData: any }[]>([]);

  return {
    data,

    setData(newData: any) {
      data.value = newData;
    },
  };
});
