import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'
export const useUsersStore = defineStore('users', {
  state: () => ({
    users: null,
    me: null
  }),
  getters: {
    getUserById: (state) => (id) => {
      return state.users.find((user) => user._id === id)
    },
    getUsersByPlantId: (state) => (id) => {
      return state.users.filter((user) => user.plantId === id)
    }
  },
  actions: {
    async getUsers () {
      const { data, error } = await useFetch(`${config.BASE_URL}/users`, {
        headers: {
          token: useAuthStore().user.token
        },
        method: 'GET'
      })
      if (error.value) throw new Error(error.value)
      this.users = data.value
    },
    async getUser () {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/get-user-data`,
        {
          headers: {
            token: useAuthStore().user.token
          }
        }
      )
      if (error.value) throw new Error(error.value)
      this.me = data.value
    },
    async registerUser (user) {
      const { data, error } = await useFetch(`${config.BASE_URL}/users`, {
        headers: {
          token: useAuthStore().user.token
        },
        method: 'POST',
        body: user
      })
      await this.getUsers()
      if (error.value) throw new Error(error.value)
      return data
    },
    async deleteUser (id) {
      const { data, error } = await useFetch(`${config.BASE_URL}/users/${id}`, {
        headers: {
          token: useAuthStore().user.token
        },
        method: 'DELETE'
      })
      await this.getUsers()
      if (error.value) throw new Error(error.value)
      return data
    },
    async updateUser (id, user) {
      const { data, error } = await useFetch(`${config.BASE_URL}/users/${id}`, {
        headers: {
          token: useAuthStore().user.token
        },
        method: 'PUT',
        body: user
      })
      this.getUsers()
      if (error.value) throw new Error(error.value)
      return data
    }
  }
})
