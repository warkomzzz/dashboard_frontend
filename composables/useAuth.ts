import { storeToRefs } from 'pinia';
import type { Auth, UserData } from '@/interfaces/auth';
import { useAuthStore } from '~/stores/auth';

interface credential {
  name: string;
  username: string;
  password?: string;
  cellphone?: number;
}

export const useAuth = () => {
  const store = useAuthStore();

  const { user, authDefault } = storeToRefs(store);
  const editUser = async (userEdited: credential) => {
    const res = await $fetch<UserData>(`${config.BASE_URL_API}/auth/users`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
      body: userEdited,
    });
    return res;
  };

  const readToken = () => {
    let auth = null;
    if (typeof window !== 'undefined') {
      auth = JSON.parse(window.localStorage.getItem('auth') as string);
    }
    user.value = auth;
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.clear();
      window.location.reload();
    }
    user.value = authDefault.value;
  };

  const validateJWT = async () => {
    try {
      const res = await $fetch<Auth>(`${config.BASE_URL_API}/auth/token`, {
        headers: {
          Authorization: `Bearer ${user.value.token}`,
        },
      });
      if (res) {
        const { token, userData } = res;
        localStorage.setItem('auth', JSON.stringify({ token, userData }));
        console.log('token refreshed');
        store.setUser({ token, userData });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return {
    readToken,
    validateJWT,
    logout,
    editUser,
    user,
  };
};
