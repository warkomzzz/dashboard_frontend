import { useAuth } from '../composables/useAuth'
import config from './config'

const { user } = useAuth()
const fetchData = async (params: Object) => {
  const res = await $fetch(`${config.BASE_URL_API}/data`, {
    headers: {
      token: user.value.token,
    },
    params,
  })
  return res
}

export { fetchData }
