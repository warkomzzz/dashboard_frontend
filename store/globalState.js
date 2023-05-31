import { defineStore } from 'pinia'
import { useDevicesStore } from './devices'
import { useUsersStore } from './users'
import { useNotificationStore } from './notifications'

export default defineStore('globalState', {
  actions: {
    async init () {
      const devicesStore = useDevicesStore()
      const userStore = useUsersStore()
      const notificationStore = useNotificationStore()

      await devicesStore.defaultDevice()
      await userStore.getUser()
      await devicesStore.getDevices()
      await notificationStore.getNotifications()
    }
  }
})
