const randomCharacters = (length) => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result
}

const formatDate = (timestamp) => {
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = ('0' + (date.getMonth() + 1)).slice(-2)
  const day = ('0' + date.getDate()).slice(-2)
  const hours = ('0' + date.getHours()).slice(-2)
  const minutes = ('0' + date.getMinutes()).slice(-2)
  const seconds = ('0' + date.getSeconds()).slice(-2)

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

const getTimeAgo = (seconds) => {
  if (seconds < 0) {
    seconds = 0
  }
  if (seconds < 59) {
    return seconds.toFixed() + ' segundos'
  }
  if (seconds > 59 && seconds <= 3600) {
    seconds = seconds / 60
    return seconds.toFixed() + ' minutos'
  }
  if (seconds > 3600 && seconds <= 86400) {
    seconds = seconds / 3600
    return seconds.toFixed() + ' horas'
  }
  if (seconds > 86400) {
    seconds = seconds / 86400
    return seconds.toFixed() + ' dias'
  }
}

export {
  randomCharacters,
  formatDate,
  getTimeAgo
}
