import { defineStore } from 'pinia'
import type { Device } from '~~/interfaces/device'

export const useDevicesStore = defineStore('devices', () => {
  const devices = ref<Device[]>([])
  const deviceSelected = ref<Device | null>(null)
  return {
    devices,
    deviceSelected,

    setDevices(device: Device[]) {
      devices.value = device
    },

    setDeviceSelected() {
      const deviceSelect = devices.value.filter((d) => d.selected === true)[0]
      deviceSelected.value = deviceSelect
    },
  }
})
