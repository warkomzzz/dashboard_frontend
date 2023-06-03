import { storeToRefs } from 'pinia';
import { useAuthStore } from '~~/store/auth';

export const useAuth = () => {
  const store = useAuthStore()

  const { user, authDefault} = storeToRefs(store)

  const readToken = () => {
    let auth = null
    if (typeof window !== 'undefined') {
      auth = JSON.parse(window.localStorage.getItem('auth') as string)
    }
    user.value = auth
  }

  const logout = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.clear()
    }
    user.value = authDefault.value
  }

  const allowToken = async() => {
    const { error } = await useFetch(`${config.BASE_URL}/allow-token`, {
      method: 'POST',
      body: { token: user.value.token }
    })
    if (error.value) {
      logout()
      throw new Error(error.value.message)
    }
  }

  return {
    readToken,
    allowToken,
    logout,
    user
  }
}
