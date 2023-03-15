import { defineStore } from 'pinia'
import config from '~~/utils/config'

export const useTemplateStore = defineStore('templates', {
  state: () => ({
    templates: []
  }),
  actions: {
    async getTemplates () {
      try {
        const { data, error } = await useFetch(`${config.BASE_URL}/templates`)
        if (error.value) throw new Error(error.value)
        this.templates = data.value.data
      } catch (error) {
        console.error('Error getting templates', error)
      }
    }
  }
})
