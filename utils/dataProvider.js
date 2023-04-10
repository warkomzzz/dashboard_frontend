import config from './config'
import { useAuthStore } from '~~/store/auth'

const fetchDataChart = async (params) => {
  const { data, error } = await useFetch(
    `${config.BASE_URL}/datas`, {
      headers: {
        token: useAuthStore().user.token
      },
      params
    })
  if (error.value) throw new Error(error.value)
  return data.value
}

export {
  fetchDataChart
}
