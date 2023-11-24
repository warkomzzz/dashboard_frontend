import { usePermissionStore } from "~~/store/permission";

export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth();

  if (!user.value.userData.erp) {

    const store = usePermissionStore();
    store.setPermission(false);

    return navigateTo('/login');
  }
});
