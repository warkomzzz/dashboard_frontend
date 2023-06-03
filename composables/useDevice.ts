import { useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia';
import type { Device } from '../interfaces/device';
import { useAuth } from './useAuth';
import { useDevicesStore } from '~~/store/devices';

const getDevices = async(token: string):Promise<Device[]> => {
  const { data, error } = await useFetch<Device[]>(`${config.BASE_URL}/user-device`, {
    headers: {
      token
    }
  })
  if (error.value) throw new Error(error.value.message)
  return data.value as Device[]
}

export const useDevice = () => {

  const { user } = useAuth()
  const store = useDevicesStore()
  const { devices, deviceSelected } = storeToRefs(store)
  const {isLoading, data} = useQuery(
    ['devices', user.value.token],
    () => getDevices(user.value.token),
  )

  watch(data, devices => {
    if (devices) store.setDevices(devices)
  })

  return {
    devices,
    deviceSelected,
    isLoading,

    // methods
    selectDevice(device: Device) {
      const selectedDevice = devices.value.find(d => d.dId === device.dId)
      if (selectedDevice) store.setDeviceSelected(selectedDevice)
    }
  }



  /* async getDevicesBySupervisor () {
    const { data, error } = await useFetch(`${config.BASE_URL}/supervisor-device`, {
      headers: {
        token: useAuthStore().user.token
      }
    })
    if (error.value) throw new Error(error.value)
    this.devices = data.value
  },
  async selectDevice (dId) {
    const { error } = await useFetch(`${config.BASE_URL}/user-device`, {
      method: 'PUT',
      headers: {
        token: useAuthStore().user.token
      },
      body: { dId }
    })
    if (error.value) throw new Error(error.value)
    await this.getDevices()
  },
  async selectDeviceBySupervisor (dId) {
    const { error } = await useFetch(`${config.BASE_URL}/supervisor-device`, {
      method: 'PUT',
      headers: {
        token: useAuthStore().user.token
      },
      body: { dId }
    })
    if (error.value) throw new Error(error.value)
    await this.getDevicesBySupervisor()
  } */


}

export default useDevice
