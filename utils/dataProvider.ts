import { useAuth } from '../composables/useAuth'
import config from './config'

const { user } = useAuth()
const fetchData = async (params: Object) => {
  const { data, error } = await useFetch(`${config.BASE_URL_API}/data`, {
    headers: {
      token: user.value.token,
    },
    params,
  })
  if (error.value) throw new Error(error.value.message)
  return data.value
}

const fetchSupervisorDataChart = async (params: Object) => {
  const { data, error } = await useFetch(
    `${config.BASE_URL_API}/supervisor-data-chart`,
    {
      headers: {
        token: user.value.token,
      },
      params,
    }
  )
  if (error.value) throw new Error(error.value.message)
  return data.value
}

const lastData = async (dId: string, variable: string) => {
  const { data } = await useFetch(`${config.BASE_URL_API}/last-data`, {
    headers: {
      token: user.value.token,
    },
    params: {
      dId,
      variable,
    },
  })
  return data.value
}

export { fetchData, lastData, fetchSupervisorDataChart }
