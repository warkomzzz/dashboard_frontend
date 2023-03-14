import useGlobalStateStore from '@/store/globalState'

const initServer = async () => {
  const globalState = useGlobalStateStore()
  await globalState.init()
}

export default initServer
