import { defineStore } from 'pinia'

export const useHoursStore = defineStore('hours', {
  state: () => ({
    hours: 60
  })
})
