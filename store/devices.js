import { defineStore } from 'pinia'
import config from '~~/utils/config'

export const useDevicesStore = defineStore('devices', {
  state: () => ({
    devices: null
  }),
  actions: {
    async getDevices () {
      const { data, error } = await useFetch(
          `${config.BASE_URL}/admin-device`
      )
      if (error.value) throw new Error(error.value)
      this.devices = data.value.data
    }
  }
})
