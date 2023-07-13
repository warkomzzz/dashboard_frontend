import config from './config'
import { useAuth } from '~~/composables/useAuth'

const { user } = useAuth()
async function getMqttCredentials() {
  const res = await $fetch(`${config.BASE_URL_API}/getmqttcredentials`, {
    method: 'POST',
    headers: {
      token: user.value.token,
    },
  })
  return res
}

export { getMqttCredentials }
