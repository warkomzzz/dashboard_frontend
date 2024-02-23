export default defineNuxtRouteMiddleware(() => {
  const { data } = useAuth()
  if (!data.value?.isDemo)
    return navigateTo('/login')
})
