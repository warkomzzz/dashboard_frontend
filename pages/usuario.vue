<script setup lang="ts">
import type { FormError } from '@nuxt/ui/dist/runtime/types'
import type { UserForm } from '../interfaces/auth'

definePageMeta({
  middleware: ['auth'],
})

const { updateUser } = useUser()
const { data: user, getSession } = useAuth()
const router = useRouter()
const toast = useToast()

const stateUser = reactive<UserForm>({
  name: '',
  username: '',
  cellphone: undefined,
  password: undefined,
})

const showPassword = ref(false)

watch(
  () => user.value,
  () => {
    stateUser.name = user.value?.name || ''
    stateUser.username = user.value?.username || ''
    stateUser.cellphone = user.value?.cellphone.toString() || ''
  },
  {
    immediate: true,
  },
)

async function submitForm() {
  try {
    await updateUser(stateUser)

    toast.add({
      title: 'Éxito',
      description: 'Los datos se actualizaron correctamente',
      timeout: 5000,
      color: 'green',
      icon: 'i-heroicons-solid-check',
    })
    await getSession()
    router.push('/')
  }
  catch (error) {
    toast.add({
      title: 'Error',
      description: 'Ocurrió un error al actualizar los datos',
      timeout: 5000,
      color: 'red',
      icon: 'i-heroicons-solid-exclamation',
    })
  }
}

function validateForm(state: UserForm): FormError[] {
  const errors: FormError[] = []
  if (!state.name)
    errors.push({ path: 'name', message: 'El nombre es requerido' })
  if (!state.username)
    errors.push({ path: 'username', message: 'El nombre de usuario es requerido' })
  return errors
}
</script>

<template>
  <div
    class="h-auto min-h-[calc(100vh-140px)] flex flex-col justify-between items-center"
  >
    <UButton
      variant="solid"
      color="white"
      class="flex items-center self-start mt-2 gap-2"
      icon="i-heroicons-solid-arrow-left"
      @click="$router.back()"
    >
      Volver
    </UButton>
    <UCard
      class="w-[80%] dark:bg-darkCard"
    >
      <template #header>
        <h2 class="text-md font-bold text-left text-grayColor dark:text-whiteContent">
          Editar Usuario
        </h2>
      </template>
      <UForm
        :state="stateUser"
        class="grid grid-cols-1 grid-flow-row lg:grid-cols-2 gap-4"
        :validate="validateForm"
        @submit="submitForm"
      >
        <UFormGroup name="name" label="Nombre" required>
          <UInput
            v-model="stateUser.name"
            placeholder="Ej: Juan Pérez"
            required
          />
        </UFormGroup>
        <UFormGroup name="username" label="Nombre de usuario" required>
          <UInput
            v-model="stateUser.username"
            placeholder="Ej: usuario123"
            required
          />
        </UFormGroup>
        <UFormGroup name="cellphone" label="Celular">
          <UInput
            v-model="stateUser.cellphone"
            placeholder="Ej: 56912345678"
          />
        </UFormGroup>
        <UFormGroup name="password" label="Contraseña">
          <UInput
            v-model="stateUser.password"
            placeholder="Ingrese una contraseña segura"
            :type="showPassword ? 'text' : 'password'"
            :ui="{ icon: { trailing: { pointer: '' } } }"
          >
            <template #trailing>
              <UButton
                :icon="showPassword ? 'i-heroicons-solid-eye-off' : 'i-heroicons-solid-eye'"
                color="gray"
                variant="link"
                @click="showPassword = !showPassword"
              />
            </template>
          </UInput>
        </UFormGroup>
        <UButton type="submit" variant="solid" class="col-span-1 lg:col-span-2 justify-center">
          Guardar
        </UButton>
      </UForm>
    </UCard>
    <div />
  </div>
</template>
