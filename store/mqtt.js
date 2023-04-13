import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import config from '~~/utils/config'

export const useMqttStore = defineStore('mqtt', {
  state: () => ({
    mqtt: null
  }),
  actions: {
    async getMqttCredentials () {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/getmqttcredentials`,
        {
          method: 'POST',
          headers: {
            token: useAuthStore().user.token
          }
        }
      )
      if (error.value) throw new Error(error.value)
      this.mqtt = data.value
    },
    async getMqttCredentialsForReconnection () {
      const { data, error } = await useFetch(
        `${config.BASE_URL}/getmqttcredentialsforreconnection`,
        {
          method: 'POST',
          headers: {
            token: useAuthStore().user.token
          }
        }
      )
      if (error.value) throw new Error(error.value)
      this.mqtt = data.value
    }
  }
})
