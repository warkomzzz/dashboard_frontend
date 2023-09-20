import { defineStore } from 'pinia';
import type { Device } from '~~/interfaces/device';

export const useDevicesStore = defineStore('devices', () => {
  const deviceSelected = ref<Device>();
  return {
    deviceSelected,
    setDeviceSelected(device: Device) {
      deviceSelected.value = device;
    },
  };
});
