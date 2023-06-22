import { useAuth } from './useAuth'
import { useDevice } from './useDevice'
export const useGlobal = () => {
  const { validateJWT } = useAuth()
  validateJWT()
}
