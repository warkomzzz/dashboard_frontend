export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth();

  if (!user.value.userData.demo) {
    return navigateTo('/login');
  }
});
