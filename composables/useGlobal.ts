import { useAuth } from './useAuth';
import { useDevice } from './useDevice';
export const useGlobal = () => {
  const { allowToken } = useAuth()
  const { selectDevice, devices } = useDevice()
  allowToken()
  setTimeout(() => {
    selectDevice(devices.value[0])

  }, 1000)

}
