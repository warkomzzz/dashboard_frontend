import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'

export const useDevicesStore = defineStore('devices', {
  state: () => ({
    devices: null,
    userDevices: null
  }),
  getters: {
    getDevicesByPlantId: (state) => (id) => {
      return state.devices.filter((device) => device.plantId === id)
    },
    getDeviceBydId: (state) => (id) => {
      return state.devices.find((device) => device.dId === id)
    },
    getSelectedDevice: (state) => {
      return state.devices.find((device) => device.selected)
    },
    getSelectedUserDevice: (state) => {
      return state.userDevices.find((device) => device.selected)
    }
  },
  actions: {
    async getDevices () {
      const { data, error } = await useFetch(`${config.BASE_URL}/device`, {
        headers: {
          token: useAuthStore().user.token
        }
      })
      if (error.value) throw new Error(error.value)
      console.log(data.value)
      this.devices = data.value
    },
    async addDevice (device) {
      const { data, error } = await useFetch(`${config.BASE_URL}/device`, {
        method: 'POST',
        headers: {
          token: useAuthStore().user.token
        },
        body: device
      })
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    },
    async updateSaverRule (rule) {
      const { data, error } = await useFetch(`${config.BASE_URL}/saver-rule`, {
        method: 'PUT',
        headers: {
          token: useAuthStore().user.token
        },
        body: {
          rule
        }
      })
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    },
    async deleteDevice (dId) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/device/${dId}`,
        {
          method: 'DELETE',
          headers: {
            token: useAuthStore().user.token
          }
        }
      )
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    },
    async updateDevice (device) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/device/${device.id}`,
        {
          method: 'PUT',
          headers: {
            token: useAuthStore().user.token
          },
          body: { data: device }
        }
      )
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    },
    async selectDevice (dId) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/device`,
        {
          method: 'PUT',
          headers: {
            token: useAuthStore().user.token
          },
          params: { dId }
        }
      )
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    },
    async getuserDevices () {
      const { data, error } = await useFetch(`${config.BASE_URL}/user-device`, {
        headers: {
          token: useAuthStore().user.token
        }
      })
      if (error.value) throw new Error(error.value)
      this.userDevices = data.value
    },
    async addAlarm (alarm) {
      const { data, error } = await useFetch(`${config.BASE_URL}/alarm-rule`, {
        method: 'POST',
        headers: {
          token: useAuthStore().user.token
        },
        body: alarm
      })
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    },
    async updateAlarmRule (alarm) {
      const { data, error } = await useFetch(`${config.BASE_URL}/alarm-rule`, {
        method: 'PUT',
        headers: {
          token: useAuthStore().user.token
        },
        body: { rule: alarm }
      })
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    },
    async deleteAlarmRule (id) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/alarm-rule`,
        {
          method: 'DELETE',
          headers: {
            token: useAuthStore().user.token
          },
          params: { emqxRuleId: id }
        }
      )
      if (error.value) throw new Error(error.value)
      await this.getDevices()
    }
  }
})
