import { storeToRefs } from 'pinia'
import type { Auth, UserData, UserForm } from '@/interfaces/auth'
import { useAuthStore } from '~/stores/auth'

export function useAuth() {
  const store = useAuthStore()

  const { user, authenticated } = storeToRefs(store)

  async function login(credentials: { username: string, password: string }) {
    const toast = useToast()
    try {
      const res = await $fetch<Auth>(`${config.BASE_URL_API}/auth/login`, {
        method: 'POST',
        body: {
          username: credentials.username.toLowerCase(),
          password: credentials.password,
        },
      })
      if (!res.token || !res.userData)
        throw new Error('Credenciales incorrectas')

      const authData = {
        token: res.token,
        userData: res.userData,
      }
      const token = useCookie('token')
      token.value = res.token

      store.setAuthenticated(true)
      store.setUser(authData)
      toast.add({
        title: 'Inicio de sesión',
        description: `Inicio de sesión exitoso - Bienvenido ${res.userData.name}`,
        color: 'green',
        timeout: 5000,
        icon: 'heroicons-solid:check-circle',
      })
    }
    catch (error: any) {
      toast.add({
        title: 'Inicio de sesión',
        description: 'Credenciales incorrectas',
        color: 'red',
        timeout: 5000,
        icon: 'heroicons-solid:exclamation-circle',
      })
    }
  }

  const logout = () => {
    const token = useCookie('token')
    store.setAuthenticated(false)
    token.value = null
  }

  const validateJWT = async () => {
    try {
      const token = useCookie('token')
      const res = await $fetch<Auth>(`${config.BASE_URL_API}/auth/token`, {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      })
      if (res) {
        token.value = res.token
        store.setUser({ token: res.token, userData: res.userData })
      }
    }
    catch (error) {
      logout()
    }
  }

  const editUser = async (userEdited: UserForm) => {
    const token = useCookie('token')
    const res = await $fetch<UserData>(`${config.BASE_URL_API}/users`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
      body: userEdited,
    })

    if (res)
      await validateJWT()

    return res
  }

  function setAuthenticated(value: boolean) {
    store.setAuthenticated(value)
  }

  return {
    login,
    authenticated,
    setAuthenticated,
    validateJWT,
    logout,
    editUser,
    user,
  }
}
