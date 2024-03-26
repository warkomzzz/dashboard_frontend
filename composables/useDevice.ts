import { useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import type { Device, Screen } from '@/interfaces/device'
import { useDevicesStore } from '~/stores/devices'

async function selectDevice() {
  try {
    const { token } = useAuth()
    const res = await $fetch<Device>(
      `${config.BASE_URL_API}/devices/users/default`,
      {
        headers: {
          Authorization: token.value!,
        },
      },
    )
    return res
  }
  catch (error) {
    return {} as Device
  }
}

export function useDevice() {
  const store = useDevicesStore()
  const { deviceSelected, screens, screenSelected, screenName }
    = storeToRefs(store)
  const { data: defaultDevice, refetch } = useQuery(['defaultDevice'], () => selectDevice(), {
    staleTime: 1000 * 60 * 5,
  })

  watch(
    defaultDevice,
    (device) => {
      if (device) {
        store.setDeviceSelected(device)
        screens.value = device.template.screens
        store.setScreenName(device.template.screens[0].name)
        screenSelected.value = {
          name: device.template.screens[0].name,
          type: device.template.screens[0].type,
          widgets: device.template.screens[0].widgets.filter(
            widget => !widget.isMulti,
          ),
        }
      }
    },
    { immediate: true },
  )

  return {
    screens,
    deviceSelected,
    screenSelected,
    screenName,
    refetch,
    getSelectedScreen(screen: string) {
      const currentScreen = screens.value?.find(s => s.name === screen)
      store.setScreenSelected(currentScreen as Screen)
    },
  }
}

export default useDevice
