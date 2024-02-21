import { storeToRefs } from 'pinia'
import type { Auth, UserData, UserForm } from '@/interfaces/auth'
import { useAuthStore } from '~/stores/auth'

export function useAuth() {
  const store = useAuthStore()

  const { user, authDefault } = storeToRefs(store)

  async function login(credentials: { username: string, password: string }) {
    const toast = useToast()
    const router = useRouter()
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
      window.localStorage.setItem('auth', JSON.stringify(authData))
      toast.add({
        title: 'Inicio de sesión',
        description: `Inicio de sesión exitoso - Bienvenido ${res.userData.name}`,
        color: 'green',
        timeout: 5000,
        icon: 'heroicons-solid:check-circle',
      })

      store.setUser(authData)
      router.push('/')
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

  const readToken = () => {
    let auth = null
    if (typeof window !== 'undefined')
      auth = JSON.parse(window.localStorage.getItem('auth') as string)

    store.setUser(auth)
  }

  const logout = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.clear()
      window.location.reload()
    }
    user.value = authDefault.value
  }

  const validateJWT = async () => {
    try {
      const res = await $fetch<Auth>(`${config.BASE_URL_API}/auth/token`, {
        headers: {
          Authorization: `Bearer ${user.value.token}`,
        },
      })
      if (res) {
        const { token, userData } = res
        localStorage.setItem('auth', JSON.stringify({ token, userData }))
        store.setUser({ token, userData })
      }
    }
    catch (error) {
      logout()
    }
  }

  const editUser = async (userEdited: UserForm) => {
    const res = await $fetch<UserData>(`${config.BASE_URL_API}/auth/users`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
      body: userEdited,
    })

    if (res)
      await validateJWT()

    return res
  }

  return {
    readToken,
    login,
    validateJWT,
    logout,
    editUser,
    user,
  }
}
