import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'
export const useUsersStore = defineStore('users', {
  state: () => ({
    users: null
  }),
  getters: {
    getUserById: (state) => (id) => {
      return state.users.find((user) => user._id === id)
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
      this.users = data.value.data
    },
    async registerUser (user) {
      const { error } = await useFetch(`${config.BASE_URL}/users`, {
        headers: {
          token: useAuthStore().user.token
        },
        method: 'POST',
        body: user
      })
      this.getUsers()
      if (error.value) throw new Error(error.value)
    },
    async deleteUser (id) {
      const { error } = await useFetch(`${config.BASE_URL}/users/${id}`, {
        headers: {
          token: useAuthStore().user.token
        },
        method: 'DELETE'
      })
      this.getUsers()
      if (error.value) throw new Error(error.value)
    },
    async updateUser (id, user) {
      const { error } = await useFetch(`${config.BASE_URL}/users/${id}`, {
        headers: {
          token: useAuthStore().user.token
        },
        method: 'PUT',
        body: user
      })
      this.getUsers()
      if (error.value) throw new Error(error.value)
    }
  }
})
