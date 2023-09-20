export default defineNuxtRouteMiddleware(() => {
  const { readToken, user } = useAuth();
  readToken();

  if (!user.value?.token) {
    return navigateTo('/login');
  }
});
