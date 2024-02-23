import config from './config'
import type { Data, SingleData } from '@/interfaces/data'

const token = useCookie('token')

async function fetchData(params: { dId: string, variable: string, chartTimeAgo: number }) {
  const res = await $fetch<Data>(`${config.BASE_URL_API}/datas/users/data`, {
    headers: {
      Authorization: `Bearer ${token.value}`,
    },
    params,
  })
  return res
}
async function fetchSingleData(params: { dId: string, variable: string, chartTimeAgo: number }) {
  const res = await $fetch<SingleData>(
    `${config.BASE_URL_API}/datas/users/data/single`,
    {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
      params,
    },
  )
  return res
}

export { fetchData, fetchSingleData }
