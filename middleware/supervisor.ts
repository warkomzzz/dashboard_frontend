export default defineNuxtRouteMiddleware(() => {
  const { data } = useAuth()

  if (!data.value?.role.includes('supervisor') || data.value?.isDemo)
    return navigateTo('/login')
})
