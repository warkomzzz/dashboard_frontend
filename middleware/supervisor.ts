export default defineNuxtRouteMiddleware(() => {
  const { data } = useAuth()

  if (!data.value?.role.includes('supervisor'))
    return navigateTo('/login')
})
