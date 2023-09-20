export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth();

  if (!user.value.userData.stream) {
    return navigateTo('/login');
  }
});
