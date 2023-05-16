import { defineStore } from 'pinia'
import { useDevicesStore } from './devices'
import { useUsersStore } from './users'
import { useMqttStore } from './mqtt'
import { useNotificationStore } from './notifications'

export default defineStore('globalState', {
  actions: {
    async init () {
      const devicesStore = useDevicesStore()
      const userStore = useUsersStore()
      const mqttStore = useMqttStore()
      const notificationStore = useNotificationStore()

      await devicesStore.defaultDevice()
      await userStore.getUser()
      await devicesStore.getDevices()
      await mqttStore.getMqttCredentials()
      await notificationStore.getNotifications()
    }
  }
})
