import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Auth } from '@/interfaces/auth'

export const useAuthStore = defineStore('Auth', () => {
  const authDefault: Auth = {
    token: '',
    userData: {
      role: [],
      name: '',
      username: '',
      cellphone: 0,
      client: {
        plants: [],
        id: '',
        name: '',
        logoImageUrl: '',
        address: '',
      },
      plantId: '',
      hasIOT: false,
      isShip: false,
      hasControl: false,
      hasStream: false,
      id: '',
      isDemo: false,
      isActive: false,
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
