import { defineStore } from 'pinia'
import type { Average, DataChart, TableData } from '~/interfaces/data'

export const useDataStore = defineStore('data', () => {
  const data = ref<{ datas: DataChart[], tableAverage: Average[], tableData: TableData[] }>()

  return {
    data,

    setData(newData: any) {
      data.value = newData
    },
  }
})
