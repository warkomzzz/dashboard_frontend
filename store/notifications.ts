import { defineStore } from 'pinia'
import type { Notification } from '@/interfaces/notification'

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<Notification[]>([])

  return {
    notifications,

    setNotifications(newNotifications: Notification[]) {
      notifications.value = newNotifications
    },
  }
})

/* async getNotifications () {
  const { data, error } = await useFetch(`${config.BASE_URL}/notifications`, {
    headers: {
      token: useAuthStore().user.token
    }
  })
  if (error.value) throw new Error(error.value)
  this.notifications = data.value
},
async getNotificationsBySupervisor () {
  const { data, error } = await useFetch(`${config.BASE_URL}/supervisor-notifications`, {
    headers: {
      token: useAuthStore().user.token
    }
  })
  if (error.value) throw new Error(error.value)
  this.notifications = data.value
},
async readNotifications (id) {
  const { data, error } = await useFetch(`${config.BASE_URL}/notifications`, {
    method: 'PUT',
    headers: {
      token: useAuthStore().user.token
    },
    body: { notifId: id }
  })
  if (error.value) throw new Error(error.value)
  this.getNotifications()
} */
