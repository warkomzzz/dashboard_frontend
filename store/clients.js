import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'
export const useClientsStore = defineStore('clients', {
  state: () => ({
    clients: null
  }),
  actions: {
    async getClients () {
      const { data, error } = await useFetch(`${config.BASE_URL}/clients`, {
        headers: {
          token: useAuthStore().user.token
        }
      })
      if (error.value) {
        throw new Error(error.value)
      }
      this.clients = data.value.clients
    },
    async createClient (client) {
      const { error } = await useFetch(`${config.BASE_URL}/clients`, {
        method: 'POST',
        headers: {
          token: useAuthStore().user.token
        },
        body: client
      })
      if (error.value) {
        throw new Error(error.value)
      }
    }
  }
})
