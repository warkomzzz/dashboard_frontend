import { useQuery, useQueryClient, useMutation } from '@tanstack/vue-query';
import { storeToRefs } from 'pinia';
import type { Device } from '../interfaces/device';
import { useAuth } from './useAuth';
import { useDevicesStore } from '~~/store/devices';

const { user } = useAuth()
const getDevices = async():Promise<Device[]> => {
  const { data, error } = await useFetch<Device[]>(`${config.BASE_URL}/user-device`, {
    headers: {
      token: user.value.token
    }
  })
  if (error.value) throw new Error(error.value.message)
  return data.value as Device[]
}
const selectDevice = async():Promise<Device> => {
  const { data } = await useFetch(`${config.BASE_URL}/defualt-device`, {
    method: 'PATCH',
    headers: {
      token: user.value.token
    }
  })
  return data.value as Device
}

export const useDevice = () => {

  const store = useDevicesStore()
  const { devices, deviceSelected } = storeToRefs(store)
  const queryClient = useQueryClient()
  const {isLoading, data} = useQuery(
    ['devices'],
    () => getDevices(),
  )

  const deviceMutation = useMutation(selectDevice, {
    onSuccess:( device ) =>  {
      queryClient.invalidateQueries({
        queryKey: ['user-device'],
        exact: false,
      });
      store.setDeviceSelected()
      queryClient.refetchQueries(
        ['user-device'],
        {
          exact: false,
        }
      );

      queryClient.setQueryData(
        ['user-device', device._id],
        device
      );

    }
  })

  watch(data, devices => {
    if (devices) store.setDevices(devices)
  })

  return {
    devices,
    deviceSelected,
    isLoading,
    deviceMutation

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
