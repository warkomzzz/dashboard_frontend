import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'
export const useTemplateStore = defineStore('templates', {
  state: () => ({
    templates: null
  }),
  actions: {
    async getTemplates () {
      const { data, error } = await useFetch(`${config.BASE_URL}/templates`, {
        headers: {
          token: useAuthStore().user.token
        }
      })
      if (error.value) throw new Error(error.value)
      this.templates = data.value
    },
    async createTemplates (template) {
      const { data, error } = await useFetch(`${config.BASE_URL}/templates`, {
        method: 'POST',
        headers: {
          token: useAuthStore().user.token
        },
        body: template
      })
      if (error.value) throw new Error(error.value)
      await this.getTemplates()
      return data
    }
  }
})
