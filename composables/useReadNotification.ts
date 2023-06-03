

import { useQuery } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import { useAuth } from './useAuth';
import type { ID, Notification } from "~~/interfaces/notification"
import { useNotificationStore } from "~~/store/notifications";

const readNotification = async(token: string, nId: ID) => {
  const { error } = await useFetch(`${config.BASE_URL}/notifications`, {
    method: 'PUT',
    headers: {
      token
    },
    body: { notifId: nId }
  })
  if (error.value) throw new Error(error.value.message)
}

export const useNotification = () => {
  const {user} = useAuth()
  const store = useNotificationStore()
  const { notifications } = storeToRefs(store)
  const {isLoading} = useQuery(
    ['notifications', user.value.token],
    () => readNotification(user.value.token, notifications.value[0]._id),
  )

  return {
    notifications,
    isLoading
  }
}

export default useNotification
