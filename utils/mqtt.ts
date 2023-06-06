import { useAuth } from '../composables/useAuth'
import config from './config'

const { user } = useAuth()
async function getMqttCredentials () {
  const { data, error } = await useFetch(
    `${config.BASE_URL}/getmqttcredentials`,
    {
      method: 'POST',
      headers: {
        token: user.value.token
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
        token: user.value.token
      }
    }
  )
  if (error.value) throw new Error(error.value)
  return data.value
}

export { getMqttCredentials, getMqttCredentialsForReconnection }
