import { defineStore } from 'pinia';
import type { Notification } from '@/interfaces/notification';

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<Notification[]>([]);

  return {
    notifications,

    setNotifications(newNotifications: Notification[]) {
      notifications.value = newNotifications;
    },
  };
});
