const { token } = useAuth()
async function updateScreen(process: any) {
  const res = await $fetch(`${config.BASE_URL_API}/templates/screen/edit`, {
    method: 'PATCH',
    headers: {
      Authorization: token.value!,
    },
    body: process,
  })

  return res
}

export function useTemplate() {
  return {
    updateScreen,
  }
}
