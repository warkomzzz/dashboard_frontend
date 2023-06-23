import Swal from "sweetalert2"

export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth()

  if (!user.value.userData.hasIOT) {
    Swal.fire({
      icon: 'warning',
      title: 'No tienes permisos para acceder a esta página',
      text: 'Contactanos para obtener acceso',
    })
    return navigateTo('/login')

  }
})
