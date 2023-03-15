import { useAuthStore } from '~~/store/auth'

export default defineNuxtRouteMiddleware((to) => {
  useAuthStore().readToken()

  let auth = null
  if (typeof window !== 'undefined') {
    auth = JSON.parse(window.localStorage.getItem('auth'))
  }
  if (auth) {
    return navigateTo('/dashboard')
  }
})
