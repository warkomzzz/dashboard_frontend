export default defineNuxtRouteMiddleware(() => {
  const { data } = useAuth()

  if (!data.value?.hasStream)
    return navigateTo('/login')
})
