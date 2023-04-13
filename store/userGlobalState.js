import { defineStore } from 'pinia'
import { useUsersStore } from './users'
import { useDevicesStore } from './devices'
import { useMqttStore } from './mqtt'

export default defineStore('userGlobalState', {
  actions: {
    async init () {
      const usersStore = useUsersStore()
      const mqttStore = useMqttStore()
      const devicesStore = useDevicesStore()

      await devicesStore.getuserDevices()
      await usersStore.getUser()
      await mqttStore.getMqttCredentials()
    }
  }
})
