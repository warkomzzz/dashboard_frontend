import config from './config'
import { useAuthStore } from '~~/store/auth'
async function getMqttCredentials () {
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
  return data.value
}
async function getMqttCredentialsForReconnection () {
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
  return data.value
}

export { getMqttCredentials, getMqttCredentialsForReconnection }
