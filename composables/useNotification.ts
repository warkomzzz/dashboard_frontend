import { useQuery } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import { useAuth } from './useAuth';
import type { Notification } from "~~/interfaces/notification"
import { useNotificationStore } from "~~/store/notifications";

const getNotifications = async(token: string):Promise<Notification[]> => {
  const { data, error } = await useFetch(`${config.BASE_URL}/notifications`, {
    headers: {
      token
    }
  })
  if (error.value) throw new Error(error.value.message)
  return data.value as Notification[]
}

export const useNotification = () => {
  const {user} = useAuth()
  const store = useNotificationStore()
  const { notifications } = storeToRefs(store)
  const {isLoading, data} = useQuery(
    ['notifications', user.value.token],
    () => getNotifications(user.value.token),
  )

  watch(data, notifications => {
    if (notifications) store.setNotifications(notifications)
  })

  return {
    notifications,
    isLoading
  }
}

export default useNotification
