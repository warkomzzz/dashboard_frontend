import { storeToRefs } from 'pinia';
import { useQuery } from '@tanstack/vue-query';
import { useAuth } from './useAuth';
import { useLocationStore } from '~~/store/locations';
import { Location } from '~~/interfaces/location';

const { user } = useAuth();

const getLocation = async (): Promise<Location[]> => {
  const res = await $fetch<Location[]>(
    `${config.BASE_URL_API}/assets/OT/locations`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );

  return res;
};

export const useLocation = () => {
  const store = useLocationStore();
  const { location } = storeToRefs(store);

  const { data, isLoading } = useQuery(
    ['Locations'],
    () => getLocation(),
    {
      staleTime: 1000 * 60 * 5,
    },
  );

  watch(data, (value) => {
    store.setLocation(value);
  });
  return {
    location,
    isLoading,
  };
};
