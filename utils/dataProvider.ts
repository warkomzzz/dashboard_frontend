import { useAuth } from '../composables/useAuth'
import config from './config'

const { user } = useAuth()
const fetchData = async (params) => {
  const { data, error } = await useFetch(`${config.BASE_URL_API}/data`, {
    headers: {
      token: user.value.token
    },
    params
  })
  if (error.value) throw new Error(error.value)
  return data.value
}

const fetchSupervisorDataChart = async (params) => {
  const { data, error } = await useFetch(
    `${config.BASE_URL_API}/supervisor-data-chart`,
    {
      headers: {
        token: user.value.token
      },
      params
    }
  )
  if (error.value) throw new Error(error.value)
  return data.value
}

const lastData = async (dId, variable) => {
  const { data, error } = await useFetch(`${config.BASE_URL_API}/last-data`, {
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
