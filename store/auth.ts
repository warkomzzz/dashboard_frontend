import { defineStore } from 'pinia'
import { ref } from 'vue'
import { Auth } from '../interfaces/auth'


export const useAuthStore = defineStore('Auth', () => {
  const authDefault = {
    token: '',
    userData: {
      _id: '',
      recoveryToken: null,
      role: '',
      name: '',
      email: '',
      cellphone: 0,
      clientId: '',
      plantId: '',
      clientName: '',
      __v: 0
    }
  }
  const user = ref<Auth>(authDefault)

  return {
    user,
    authDefault
  }
})
