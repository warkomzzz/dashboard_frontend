import { useQuery } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import { useAuth } from './useAuth';
import type { Device, Screen } from '@/interfaces/device';
import { useDevicesStore } from '~/stores/devices';

const { user } = useAuth();
const selectDevice = async () => {
  const res = await $fetch<Device>(
    `${config.BASE_URL_API}/devices/users/default`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );
  return res;
};

export const useDevice = () => {
  const store = useDevicesStore();
  const { deviceSelected, screens, screenSelected, screenName } =
    storeToRefs(store);
  const defaultDevice = useQuery(['defaultDevice'], () => selectDevice(), {
    staleTime: 1000 * 60 * 5,
  });

  watch(
    defaultDevice.data,
    (device) => {
      if (device) {
        store.setDeviceSelected(device);
        screens.value = device.template.screens;
        store.setScreenName(device.template.screens[0].name);
        screenSelected.value = {
          name: device.template.screens[0].name,
          type: device.template.screens[0].type,
          widgets: device.template.screens[0].widgets.filter(
            (widget) => !widget.multi,
          ),
          value: device.template.screens[0].name,
        };
      }
    },
    { immediate: true },
  );

  return {
    screens,
    deviceSelected,
    screenSelected,
    screenName,
    getSelectedScreen(screen: string) {
      const currentScreen = screens.value?.find((s) => s.name === screen);
      store.setScreenSelected(currentScreen as Screen);
    },
  };
};

export default useDevice;
