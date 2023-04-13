import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'
export const useClientsStore = defineStore('clients', {
  state: () => ({
    clients: null
  }),
  getters: {
    getClientById: (state) => (id) => {
      return state.clients.find((client) => client._id === id)
    }
  },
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
      this.clients = data.value
    },
    async createClient (client) {
      const { data, error } = await useFetch(`${config.BASE_URL}/clients`, {
        method: 'POST',
        headers: {
          token: useAuthStore().user.token
        },
        body: client
      })
      if (error.value) {
        throw new Error(error.value)
      }
      await this.getClients()
      return data
    },
    async deleteClient (id) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/clients/${id}`,
        {
          method: 'DELETE',
          headers: {
            token: useAuthStore().user.token
          }
        }
      )
      if (error.value) throw new Error(error.value)
      await this.getClients()
      return data
    },
    async updateClient (id, client) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/clients/${id}`,
        {
          method: 'PUT',
          headers: {
            token: useAuthStore().user.token
          },
          body: client
        }
      )
      if (error.value) throw new Error(error.value)
      await this.getClients()
      return data
    }
  }
})
