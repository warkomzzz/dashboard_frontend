import { usePermissionStore } from '~/stores/permission'

export default defineNuxtRouteMiddleware(() => {
  const { data } = useAuth()

  if (!data.value?.hasERP || !data.value?.role.includes('supervisor')) {
    const store = usePermissionStore()
    store.setPermission(false)

    return navigateTo('/login')
  }
})
