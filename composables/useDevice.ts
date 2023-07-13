import { useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { useAuth } from './useAuth'
import type { Device } from '@/interfaces/device'
import { useDevicesStore } from '@/store/devices'

const { user } = useAuth()
const getDevices = async (): Promise<Device[]> => {
  const res = await $fetch<Device[]>(`${config.BASE_URL_API}/user-device`, {
    headers: {
      token: user.value.token,
    },
  })
  return res
}
const selectDevice = async () => {
  const res = await $fetch<Device>(`${config.BASE_URL_API}/default-device`, {
    headers: {
      token: user.value.token,
    },
  })
  return res
}

export const useDevice = () => {
  const store = useDevicesStore()
  const { devices, deviceSelected } = storeToRefs(store)
  const { isLoading, data } = useQuery(['devices'], () => getDevices(), {
    staleTime: 1000 * 60 * 5,
  })

  const defaultDevice = useQuery(['defaultDevice'], () => selectDevice(), {
    staleTime: 1000 * 60 * 5,
  })

  watch(
    data,
    (devices) => {
      if (devices) {
        store.setDevices(devices)
      }
    },
    { immediate: true }
  )

  watch(
    defaultDevice.data,
    (device) => {
      if (device) {
        store.setDeviceSelected(device)
      }
    },
    { immediate: true }
  )

  return {
    devices,
    deviceSelected,
    isLoading,
  }
}

export default useDevice
