import { defineStore } from 'pinia';

export const useHoursStore = defineStore('hours', () => {
  const hours = ref<number>(60);

  return {
    hours,

    // actions
    setHour(hour: number) {
      hours.value = hour;
    },
  };
});
