import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { useAuth } from './useAuth'
import type { Notification } from '@/interfaces/notification'
import { useNotificationStore } from '~/stores/notifications'

async function getNotifications(): Promise<Notification[]> {
  const { user } = useAuth()
  let res: Notification[] = []
  if (user.value.userData.role.includes('user')) {
    res = await $fetch<Notification[]>(
    `${config.BASE_URL_API}/notifications`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
    )
  }
  if (user.value.userData.role.includes('supervisor')) {
    res = await $fetch<Notification[]>(
      `${config.BASE_URL_API}/notifications/supervisor/unreaded`,
      {
        headers: {
          Authorization: `Bearer ${user.value.token}`,
        },
      },
    )
  }
  return res
}

async function readNotification(id: string): Promise<Notification> {
  const { user } = useAuth()
  const res = await $fetch<Notification>(
    `${config.BASE_URL_API}/notifications/${id}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
      body: { readed: true },
    },
  )
  return res
}

export function useNotification() {
  const store = useNotificationStore()
  const { notifications } = storeToRefs(store)
  const { isLoading, data, refetch } = useQuery(['notifications'], () =>
    getNotifications())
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
        notification,
      )
    },
    onSettled: () => {
      // Cuando termina con error o successs
    },
  })

  watch(
    data,
    (notifications) => {
      if (notifications)
        store.setNotifications(notifications)
    },
    { immediate: true },
  )

  return {
    notifications,
    refetch,
    isLoading,
    notificationMutation,
    readNotification: notificationMutation,
  }
}

export default useNotification
