import { defineStore } from 'pinia';
import type { Device, Screen } from '~~/interfaces/device';

export const useDevicesStore = defineStore('devices', () => {
  const deviceSelected = ref<Device>();
  const screens = ref<Screen[]>();
  const screenSelected = ref<Screen>();
  const screenName = ref<string>();
  return {
    deviceSelected,
    screens,
    screenSelected,
    screenName,
    setDeviceSelected(device: Device) {
      deviceSelected.value = device;
    },

    setScreens(screen: Screen[]) {
      screens.value = screen;
    },

    setScreenSelected(screen: Screen) {
      screenSelected.value = screen;
    },

    setScreenName(name: string) {
      screenName.value = name;
    },
  };
});
