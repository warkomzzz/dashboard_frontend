import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', () => {
    const theme = ref<string>('light')

    return {
      theme,

      setTheme (them:string) {
        theme.value = them
      }

  }
})
