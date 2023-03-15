import { defineStore } from 'pinia'
import config from '~~/utils/config'

export const useDevicesStore = defineStore('devices', {
  state: () => ({
    devices: []
  }),
  actions: {
    async getDevices () {
      try {
        const { data, error } = await useFetch(`${config.BASE_URL}/admin-device`)
        if (error.value) throw new Error(error.value)
        this.devices = data.value.data
      } catch (error) {
        console.error('Error getting devices', error)
      }
    }
  }
})
