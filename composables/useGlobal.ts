import { useAuth } from './useAuth';
import { useDevice } from './useDevice';
export const useGlobal = () => {
  const { validateJWT } = useAuth()
  const { selectDevice, devices, deviceMutation } = useDevice()
  deviceMutation.mutate()
  validateJWT()

}
