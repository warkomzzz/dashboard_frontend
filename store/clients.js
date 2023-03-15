import { defineStore } from 'pinia'
import config from '~~/utils/config'
export const useClientsStore = defineStore('clients', {
  state: () => ({
    clients: []
  }),
  actions: {
    async getClients () {
      try {
        const { data, error } = await useFetch(`${config.BASE_URL}/clients`)
        if (error.value) throw new Error(error.value)
        this.clients = data.value.clients
      } catch (error) {
        console.error('Error getting clients', error)
      }
    }
  }
})
