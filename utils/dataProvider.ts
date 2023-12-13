import { useAuth } from '../composables/useAuth'
import config from './config'
import type { Data, SingleData } from '@/interfaces/data'

async function fetchData(params: { dId: string, variable: string, chartTimeAgo: number }) {
  const { user } = useAuth()
  const res = await $fetch<Data>(`${config.BASE_URL_API}/datas/users/data`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    params,
  })
  return res
}
async function fetchSingleData(params: { dId: string, variable: string, chartTimeAgo: number }) {
  const { user } = useAuth()
  const res = await $fetch<SingleData>(
    `${config.BASE_URL_API}/datas/users/data/single`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
      params,
    },
  )
  return res
}

export { fetchData, fetchSingleData }
