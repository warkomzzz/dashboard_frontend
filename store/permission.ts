import { defineStore } from "pinia";

export const usePermissionStore = defineStore('permission', () => {
  const permission = ref<boolean>(true);

  return {
    permission,

    setPermission(newPermission:boolean) {
      permission.value = newPermission;
    },

  };
});
