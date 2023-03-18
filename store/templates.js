import { defineStore } from 'pinia'
import config from '~~/utils/config'
export const useTemplateStore = defineStore('templates', {
  state: () => ({
    templates: null
  }),
  actions: {
    async getTemplates () {
      const { data, error } = await useFetch(`${config.BASE_URL}/templates`)
      if (error.value) throw new Error(error.value)
      this.templates = data.value.data
    }
  }
})
