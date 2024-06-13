
const { token } = useAuth()
const updateScreen = async (process: any) => {
  const res = await $fetch(`${config.BASE_URL_API}/templates/screen/edit`, {
    method: 'PATCH',
    headers: {
      Authorization: token.value!
    },
    body: process
  })

  return res

}

export const useTemplate = () => {

  return {
    updateScreen
  }
}
