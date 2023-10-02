import { useAuth } from './useAuth';
export const useGlobal = () => {
  const { validateJWT } = useAuth();
  useManual();
  usePlan();
  useCertification();
  useDocument();
  useRespaldo();
  validateJWT();
};
