import { defineStore } from 'pinia'

export const useAuthStore = defineStore('Auth', {
  state: () => ({
    user: {}
  }),
  actions: {
    readToken () {
      let auth
      if (typeof window !== 'undefined') {
        auth = JSON.parse(window.localStorage.getItem('auth'))
      }
      this.user = auth
    }
  }
})
