import { defineStore } from 'pinia'
import { ref } from 'vue'
import { Auth } from '../interfaces/auth'

export const useAuthStore = defineStore('Auth', () => {
  const authDefault = {
    token: '',
    userData: {
      recoveryToken: null,
      role: '',
      name: '',
      email: '',
      cellphone: 0,
      clientId: '',
      plantId: '',
      clientName: '',
      uid: '',
      hasIOT: false,
    },
  }
  const user = ref<Auth>(authDefault)

  return {
    user,
    authDefault,

    setUser(auth: Auth) {
      user.value = auth
    },
  }
})
