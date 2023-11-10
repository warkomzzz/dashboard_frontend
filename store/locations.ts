import { defineStore } from 'pinia';
import { Location } from '~~/interfaces/location';

export const useLocationStore = defineStore('location', () => {
  const location = ref<Location[]>([]);

  return {
    location,

    setLocation(newLocation: Location[]) {
      location.value = newLocation;
    },
  };
});
