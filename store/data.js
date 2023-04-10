import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'

export const useDataStore = defineStore('data', {
  state: () => ({
    data: []
  }),
  actions: {
    async getData (param) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/datas`, {
          headers: {
            token: useAuthStore().user.token
          },
          params: param
        })
      if (error.value) throw new Error(error.value)
      this.data = data.value
    }
  }
})
