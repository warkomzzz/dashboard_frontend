import { defineStore } from 'pinia'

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
        window.localStorage.removeItem('auth')
      }
      this.user = null
    }
  }
})
