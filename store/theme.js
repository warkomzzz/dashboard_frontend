import { defineStore } from 'pinia'

export const useThemeStore = defineStore({
  state: () => ({
    theme: 'light'
  }),
  actions: {
    setTheme (theme) {
      this.theme = theme
    }
  }
})
