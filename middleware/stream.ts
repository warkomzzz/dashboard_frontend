export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth()

  if (!user.value.userData.hasStream)
    return navigateTo('/login')
})
