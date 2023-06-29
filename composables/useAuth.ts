import { storeToRefs } from 'pinia'
import type { Auth } from '../interfaces/auth'
import { useAuthStore } from '~~/store/auth'

interface credential {
  name: string
  email: string
  password: string
  cellphone: number

}

export const useAuth = () => {
  const store = useAuthStore()

  const { user, authDefault } = storeToRefs(store)
  const editUser = async (userEdited: credential) => {
    const { data, error } = await useFetch(`${config.BASE_URL_API}/user`, {
      method: 'PATCH',
      headers: {
        token: user.value.token,
      },
      body: userEdited
    })
    if (error.value) {
      throw new Error(error.value.message)
    }
    return data.value
  }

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
    editUser,
    user,
  }
}
