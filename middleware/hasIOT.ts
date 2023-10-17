export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth();

  if (!user.value.userData.hasIOT) {
    ElMessageBox.confirm(
      'Contáctanos para obtener acceso',
      'No tienes permisos para acceder a esta página',
      {
        showCancelButton: false,
        showConfirmButton: false,
        customStyle: {
          textAlign: 'center',
          fontFamily: 'sans-serif',
        },
        type: 'warning',
        center: true,
      },
    );
    return navigateTo('/login');
  }
});
