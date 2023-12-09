import { useAuth } from './useAuth'

export function useGlobal() {
  const { validateJWT } = useAuth()
  validateJWT()
}
