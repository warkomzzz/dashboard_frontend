import { defineStore } from 'pinia'
import { useClientsStore } from './clients'
import { useUsersStore } from './users'
import { useDevicesStore } from './devices'
import { useTemplateStore } from './templates'
import { useAuthStore } from './auth'

export default defineStore('globalState', {
  actions: {
    async init () {
      const authStore = useAuthStore()
      const clientsStore = useClientsStore()
      const usersStore = useUsersStore()
      const devicesStore = useDevicesStore()
      const templateStore = useTemplateStore()

      authStore.readToken()
      await clientsStore.getClients()
      await usersStore.getUsers()
      await devicesStore.getDevices()
      await templateStore.getTemplates()
    }
  }
})
