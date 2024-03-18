import { useMutation } from '@tanstack/vue-query'
import type { UserData, UserForm } from '../interfaces/auth'

const { token } = useAuth()

async function updateUser(userForm: UserForm) {
  const response = await $fetch<UserData>(`${config.BASE_URL_API}/users`, {
    method: 'PATCH',
    headers: {
      Authorization: token.value!,
    },
    body: userForm,
  })

  return response
}

export function useUser() {
  const updateUserMutation = useMutation(updateUser)

  return {
    updateUser: updateUserMutation.mutateAsync,
  }
}
