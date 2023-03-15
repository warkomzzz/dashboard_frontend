import { defineStore } from 'pinia'
import config from '~~/utils/config'
export const useUsersStore = defineStore('users', {
  state: () => ({
    users: []
  }),
  actions: {
    async getUsers () {
      try {
        const { data, error } = await useFetch(`${config.BASE_URL}/users`)
        if (error.value) throw new Error(error.value)
        this.users = data.value.data
      } catch (error) {
        console.error('Error getting users', error)
      }
    }
  }
})
