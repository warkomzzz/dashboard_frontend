import { io } from 'socket.io-client'
import config from '@/utils/config'
import eventBus from '@/utils/eventBus'

interface Data {
  plantId: string
  dId: string
  variable: string
  value: number
  deviceName: string
}

export function useSocket() {
  const { token, data: user } = useAuth()
  const socket = io(config.BASE_URL, {
    extraHeaders: {
      authorization: token.value!,
    },
  })
  const toast = useToast()

  socket.on('connect', () => {
    console.log(user.value?.name, 'connected')
  })

  socket.on(`${user?.value?.plantId}/sdata`, (data: Data | Data[]) => {
    if (Array.isArray(data) && data.length > 1) { eventBus.emit(`${data[0].plantId}/${data[0].dId}/multi/sdata`, data) }
    else if (!Array.isArray(data)) {
      eventBus.emit(`${data.plantId}/${data.dId}/${data.variable}/sdata`, data)
      eventBus.emit(`${data.plantId}/${data.dId}/${data.variable}/actdata`, data)
    }
  })

  socket.on(`${user.value?.plantId}/stream`, (data: string) => {
    eventBus.emit(`${user.value?.plantId}/stream`, data)
  })

  socket.on('disconnect', () => {

  })
  const { refetch } = useNotification()
  if (user.value?.role.includes('user') && !user.value?.role.includes('supervisor')) {
    socket.on(
    `${user.value?.plantId}/notification`,
    (data: { alarm: any, value: number }) => {
      toast.add({
        title: 'Anomalia Detectada',
        description: `El dispositivo ${data.alarm.dId} ha detectado una anomalia.`,
        icon: 'i-heroicons-solid-exclamation',
        color: 'orange',
        timeout: 10000,
      })

      refetch()
    },
    )
  }

  if (user.value?.role.includes('supervisor')) {
    socket.on(
      `${user.value?.client.id}/notification`,
      (data: { alarm: any, value: number }) => {
        toast.add({
          title: 'Anomalia Detectada',
          description: `El dispositivo ${data.alarm.dId} ha detectado una anomalia.`,
          icon: 'i-heroicons-solid-exclamation',
          color: 'orange',
          timeout: 10000,
        })

        refetch()
      },
    )
  }

  return { socket }
}
