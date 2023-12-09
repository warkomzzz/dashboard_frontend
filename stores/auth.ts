import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Auth } from '@/interfaces/auth';

export const useAuthStore = defineStore('Auth', () => {
  const authDefault:any = {
    token: '',
    userData: {
      role: '',
      name: '',
      username: '',
      cellphone: 0,
      client: {
        plants: [],
        _id: '',
        name: '',
        logoImageUrl: '',
        address: '',
        cellphone: 0,
      },
      plantId: '',
      hasIOT: false,
      barco: false,
      control: false,
      stream: false,
      _id: '',
    },
  };
  const user = ref<Auth>(authDefault);

  return {
    user,
    authDefault,

    setUser(auth: Auth) {
      user.value = auth;
    },
  };
});
