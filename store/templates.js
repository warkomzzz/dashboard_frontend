import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'
export const useTemplateStore = defineStore('templates', {
  state: () => ({
    templates: null
  }),
  getters: {
    getTemplateById: (state) => (id) => {
      return state.templates.find((template) => template._id === id)
    }
  },
  actions: {
    async getTemplates () {
      const { data, error } = await useFetch(`${config.BASE_URL}/template`, {
        headers: {
          token: useAuthStore().user.token
        }
      })
      if (error.value) throw new Error(error.value)
      this.templates = data.value
    },
    async createTemplates (template) {
      const { data, error } = await useFetch(`${config.BASE_URL}/template`, {
        method: 'POST',
        headers: {
          token: useAuthStore().user.token
        },
        body: { template }
      })
      if (error.value) throw new Error(error.value)
      await this.getTemplates()
      return data
    },
    async updateTemplate (id, template) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/template/${id}`,
        {
          method: 'PUT',
          headers: {
            token: useAuthStore().user.token
          },
          body: template
        }
      )
      if (error.value) throw new Error(error.value)
      await this.getTemplates()
      return data
    },
    async deleteTemplate (id) {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/template/${id}`,
        {
          method: 'DELETE',
          headers: {
            token: useAuthStore().user.token
          }
        }
      )
      if (error.value) throw new Error(error.value)
      await this.getTemplates()
      return data
    }
  }
})
