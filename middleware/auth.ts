export default defineNuxtRouteMiddleware(async (to) => {
  const { setAuthenticated } = useAuth()
  const token = useCookie('token')
  if (token.value)
    setAuthenticated(true)

  if (token.value && to.name === 'login')
    return navigateTo('/')

  if (!token.value && to.name !== 'login') {
    abortNavigation()
    return navigateTo('/login')
  }
})
