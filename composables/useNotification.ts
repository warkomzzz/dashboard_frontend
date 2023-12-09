import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import { useAuth } from './useAuth';
import type { Notification } from '@/interfaces/notification';
import { useNotificationStore } from '~/stores/notifications';

const { user } = useAuth();

const getNotifications = async (): Promise<Notification[]> => {
  const res = await $fetch<Notification[]>(
    `${config.BASE_URL_API}/notifications`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );
  return res;
};

const readNotification = async (id: string): Promise<Notification> => {
  const res = await $fetch<Notification>(
    `${config.BASE_URL_API}/notifications/${id}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
      body: { readed: true },
    },
  );
  return res;
};

export const useNotification = () => {
  const store = useNotificationStore();
  const { notifications } = storeToRefs(store);
  const { isLoading, data } = useQuery(['notifications'], () =>
    getNotifications(),
  );
  const queryClient = useQueryClient();
  const notificationMutation = useMutation(readNotification, {
    onSuccess: (notification) => {
      queryClient.invalidateQueries({
        queryKey: ['notifications'],
        exact: false,
      });

      queryClient.refetchQueries(['notifications'], {
        exact: false,
      });

      queryClient.setQueryData(
        ['notifications', notification.id],
        notification,
      );
    },
    onSettled: () => {
      // Cuando termina con error o successs
    },
  });

  watch(
    data,
    (notifications) => {
      if (notifications) store.setNotifications(notifications);
    },
    { immediate: true },
  );

  return {
    notifications,
    isLoading,
    notificationMutation,
    readNotification: notificationMutation,
  };
};

export default useNotification;
