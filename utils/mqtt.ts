import { useAuth } from '../composables/useAuth'
import config from './config'

type credentials = {
  username: string
  password: string
}

const { user } = useAuth()
async function getMqttCredentials(): Promise<credentials> {
  const { data, error } = await useFetch(
    `${config.BASE_URL}/getmqttcredentials`,
    {
      method: 'POST',
      headers: {
        token: user.value.token,
      },
    }
  )
  if (error.value) throw new Error(error.value)
  return data.value as credentials
}
async function getMqttCredentialsForReconnection(): Promise<credentials> {
  const { data, error } = await useFetch(
    `${config.BASE_URL}/getmqttcredentialsforreconnection`,
    {
      method: 'POST',
      headers: {
        token: user.value.token,
      },
    }
  )
  if (error.value) throw new Error(error.value)
  return data.value as credentials
}

export { getMqttCredentials, getMqttCredentialsForReconnection }
