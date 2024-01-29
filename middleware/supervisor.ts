export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth()

  if (!user.value.userData.role.includes('supervisor'))
    return navigateTo('/login')
})
