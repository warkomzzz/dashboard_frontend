import { storeToRefs } from 'pinia'
import type { Auth } from '../interfaces/auth'
import { useAuthStore } from '~~/store/auth'

export const useAuth = () => {
  const store = useAuthStore()

  const { user, authDefault } = storeToRefs(store)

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
      window.location.reload()
    }
    user.value = authDefault.value
  }

  const validateJWT = async () => {
    const { data, error } = await useFetch(`${config.BASE_URL_API}/token`, {
      headers: {
        token: user.value.token,
      },
    })
    if (data.value) {
      const { token, userData } = data.value as Auth
      localStorage.setItem('auth', JSON.stringify({ token, userData }))
      user.value = { token, userData }
    }
    if (error.value) {
      logout()
    }
  }

  return {
    readToken,
    validateJWT,
    logout,
    user,
  }
}
