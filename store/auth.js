import { defineStore } from 'pinia'
import config from '~~/utils/config'

export const useAuthStore = defineStore('Auth', {
  state: () => ({
    user: null
  }),
  actions: {
    readToken () {
      let auth = null
      if (typeof window !== 'undefined') {
        auth = JSON.parse(window.localStorage.getItem('auth'))
      }
      this.user = auth
    },
    logout () {
      if (typeof window !== 'undefined') {
        window.localStorage.clear()
      }
      this.user = null
    },
    async allowToken () {
      const { data, error } = await useFetch(`${config.BASE_URL}/allow-token`, {
        method: 'POST',
        body: { token: this.user.token }
      })
      if (error.value) {
        this.logout()
        throw new Error(error.value)
      }
    }
  }
})
