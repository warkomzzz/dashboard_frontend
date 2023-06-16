import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { useAuth } from './useAuth'
import type { ID, Notification } from '~~/interfaces/notification'
import { useNotificationStore } from '~~/store/notifications'

const { user } = useAuth()

const getNotifications = async (): Promise<Notification[]> => {
  const { data } = await useFetch(`${config.BASE_URL_API}/notifications`, {
    headers: {
      token: user.value.token,
    },
  })
  return data.value as Notification[]
}

const readNotification = async (nId: ID): Promise<Notification> => {
  const { data } = await useFetch(`${config.BASE_URL_API}/notifications`, {
    method: 'PATCH',
    headers: {
      token: user.value.token,
    },
    body: { notifId: nId },
  })
  return data.value as Notification
}

export const useNotification = () => {
  const store = useNotificationStore()
  const { notifications } = storeToRefs(store)
  const { isLoading, data } = useQuery(['notifications'], () =>
    getNotifications()
  )
  const queryClient = useQueryClient()
  const notificationMutation = useMutation(readNotification, {
    onSuccess: (notification) => {
      queryClient.invalidateQueries({
        queryKey: ['notifications'],
        exact: false,
      })

      queryClient.refetchQueries(['notifications'], {
        exact: false,
      })

      queryClient.setQueryData(
        ['notifications', notification._id],
        notification
      )
    },
    onSettled: () => {
      // Cuando termina con error o successs
    },
  })

  watch(
    data,
    (notifications) => {
      if (notifications) store.setNotifications(notifications)
    },
    { immediate: true }
  )

  return {
    notifications,
    isLoading,
    notificationMutation,
    readNotification: notificationMutation.mutate,
  }
}

export default useNotification
