export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth()
  if (!user.value.userData.isDemo)
    return navigateTo('/login')
})
