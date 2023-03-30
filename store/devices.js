import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'

export const useDevicesStore = defineStore('devices', {
  state: () => ({
    devices: null
  }),
  getters: {
    getDevicesByPlantId: (state) => (id) => {
      return state.devices.filter((device) => device.plantId === id)
    }
  },
  actions: {
    async getDevices () {
      const { data, error } = await useFetch(
          `${config.BASE_URL}/devices`, {
            headers: {
              token: useAuthStore().user.token
            }
          })
      if (error.value) throw new Error(error.value)
      this.devices = data.value
    }
  }
})
