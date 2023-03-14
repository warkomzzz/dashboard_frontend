import { defineStore } from 'pinia'
import { useClientsStore } from './clients'
import { useUsersStore } from './users'
import { useDevicesStore } from './devices'
import { useTemplateStore } from './templates'

export default defineStore('globalState', {
  actions: {
    async init () {
      useClientsStore().getClients()
      useUsersStore().getUsers()
      useDevicesStore().getDevices()
      useTemplateStore().getTemplates()
    }
  }
})
