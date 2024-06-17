import { utils, write, type Sheet } from 'xlsx'
import config from './config'
import type { Average, TableData } from '~/interfaces/data'
import type { ContactForm } from '~/interfaces/auth'

const { token } = useAuth()

function getTimeAgo(seconds: number) {
  if (seconds < 0)
    seconds = 0

  if (seconds < 59)
    return `${seconds.toFixed()} segundos`

  if (seconds > 59 && seconds <= 3600) {
    seconds = seconds / 60
    return `${seconds.toFixed()} minutos`
  }
  if (seconds > 3600 && seconds <= 86400) {
    seconds = seconds / 3600
    return `${seconds.toFixed()} horas`
  }
  if (seconds > 86400) {
    seconds = seconds / 86400
    return `${seconds.toFixed()} dias`
  }
}

async function sendMessage(message: ContactForm) {


  await useFetch(`${config.BASE_URL_API}/email/contact`, {
    method: 'POST',
    headers: {
      Authorization: token.value!,
    },
    body: message,
  })
}




export { getTimeAgo, sendMessage }
