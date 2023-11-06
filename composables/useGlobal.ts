import { useAuth } from './useAuth';
export const useGlobal = () => {
  const { validateJWT } = useAuth();
  validateJWT();
};
