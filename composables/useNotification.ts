import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { Notification } from '@/interfaces/notification'
import { useNotificationStore } from '~/stores/notifications'

const { token, data: user, getSession } = useAuth()
async function getNotifications(): Promise<Notification[]> {
  try {
    let res: Notification[] = []
    if (user.value?.role.includes('user')) {
      res = await $fetch<Notification[]>(
      `${config.BASE_URL_API}/notifications`,
      {
        headers: {
          Authorization: token.value!,
        },
      },
      )
    }
    if (user.value?.role.includes('supervisor')) {
      res = await $fetch<Notification[]>(
        `${config.BASE_URL_API}/notifications/supervisor/unreaded`,
        {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        },
      )
    }
    return res
  }
  catch (error: any) {
    if (error.statusCode === 401)
      getSession()
    return []
  }
}

async function readNotification(id: string): Promise<Notification> {
  const res = await $fetch<Notification>(
    `${config.BASE_URL_API}/notifications/${id}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: token.value!,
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
        ['notifications', notification.id],
        notification,
      )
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
