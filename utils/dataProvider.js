import config from './config'
import { useAuthStore } from '~~/store/auth'

const fetchDataChart = async (params) => {
  const { data, error } = await useFetch(`${config.BASE_URL}/data-chart`, {
    headers: {
      token: useAuthStore().user.token
    },
    params
  })
  if (error.value) throw new Error(error.value)
  return data.value
}

const lastData = async (dId, variable) => {
  const { data, error } = await useFetch(`${config.BASE_URL}/last-data`, {
    headers: {
      token: useAuthStore().user.token
    },
    params: {
      dId,
      variable
    }
  })
  if (error.value) throw new Error(error.value)
  return data.value[0]?.value
}

const adminTotalizator = async (params) => {
  const { data, error } = await useFetch(`${config.BASE_URL}/totalizator`, {
    headers: {
      token: useAuthStore().user.token
    },
    params
  })
  if (error.value) throw new Error(error.value)
  return data.value.value
}

export { fetchDataChart, lastData, adminTotalizator }
