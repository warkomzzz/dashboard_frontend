import { useAuth } from '../composables/useAuth'
import config from './config'

const { user } = useAuth()
const fetchData = async (params) => {
  const { data, error } = await useFetch(`${config.BASE_URL}/data`, {
    headers: {
      token: user.value.token,
    },
    params,
  })
  if (error.value) throw new Error(error.value)
  return data.value
}

const fetchSupervisorDataChart = async (params) => {
  const { data, error } = await useFetch(
    `${config.BASE_URL}/supervisor-data-chart`,
    {
      headers: {
        token: user.value.token,
      },
      params,
    }
  )
  if (error.value) throw new Error(error.value)
  return data.value
}

const lastData = async (dId, variable) => {
  const { data, error } = await useFetch(`${config.BASE_URL}/last-data`, {
    headers: {
      token: user.value.token,
    },
    params: {
      dId,
      variable,
    },
  })
  if (error.value) throw new Error(error.value)
  return data.value[0]?.value
}

/* const totalizator = async (params) => {
  const { data, error } = await useFetch(`${config.BASE_URL}/user-totalizator`, {
    headers: {
      token: useAuthStore().user.token
    },
    params
  })
  if (error.value) throw new Error(error.value)
  return data.value.value
} */

export { fetchData, lastData, /* totalizator */ fetchSupervisorDataChart }
