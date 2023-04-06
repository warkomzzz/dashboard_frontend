import { defineStore } from 'pinia'
import { useClientsStore } from './clients'
import { useUsersStore } from './users'
import { useDevicesStore } from './devices'
import { useTemplateStore } from './templates'
import { useAuthStore } from './auth'
import { useMqttStore } from './mqtt'

export default defineStore('globalState', {
  actions: {
    async init () {
      const authStore = useAuthStore()
      const clientsStore = useClientsStore()
      const usersStore = useUsersStore()
      const devicesStore = useDevicesStore()
      const templateStore = useTemplateStore()
      const mqttStore = useMqttStore()

      authStore.readToken()
      await clientsStore.getClients()
      await usersStore.getUsers()
      await usersStore.getUser()
      await devicesStore.getDevices()
      await templateStore.getTemplates()
      await mqttStore.getMqttCredentials()
    }
  }
})
