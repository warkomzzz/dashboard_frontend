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
    },
    getDeviceBydId: (state) => (id) => {
      return state.devices.find((device) => device.dId === id)
    },
    getSelectedUserDevice: (state) => {
      return state.devices.find((device) => device.selected)
    }
  },
  actions: {
    async getDevices () {
      const { data, error } = await useFetch(`${config.BASE_URL}/user-device`, {
        headers: {
          token: useAuthStore().user.token
        }
      })
      if (error.value) throw new Error(error.value)
      this.devices = data.value
    },
    async getDevicesBySupervisor () {
      const { data, error } = await useFetch(`${config.BASE_URL}/supervisor-device`, {
        headers: {
          token: useAuthStore().user.token
        }
      })
      if (error.value) throw new Error(error.value)
      this.devices = data.value
    },
    async selectDevice (dId) {
      const { error } = await useFetch(`${config.BASE_URL}/user-device`, {
        method: 'PUT',
        headers: {
          token: useAuthStore().user.token
        },
        body: { dId }
      })
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    },
    async selectDeviceBySupervisor (dId) {
      const { error } = await useFetch(`${config.BASE_URL}/supervisor-device`, {
        method: 'PUT',
        headers: {
          token: useAuthStore().user.token
        },
        body: { dId }
      })
      if (error.value) throw new Error(error.value)
      await this.getDevicesBySupervisor()
    },
    async defaultDevice () {
      const { error } = await useFetch(`${config.BASE_URL}/defualt-device`, {
        method: 'PUT',
        headers: {
          token: useAuthStore().user.token
        }
      })
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    }
  }
})
