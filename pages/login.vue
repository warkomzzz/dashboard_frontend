<template>
  <div class="flex justify-center items-center h-screen">
    <Card class="px-6 mx-auto xl:w-1/4 lg:w-1/3 md:w-2/4 sm:w-[80%] w-[90%]">
      <template #main>
        <div class="w-full px-4">
          <img
            class="w-full"
            src="https://res.cloudinary.com/dwnzoup02/image/upload/c_scale,q_auto:eco,w_590/v1678890417/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png"
            alt="Logo Ingelsa"
          />
        </div>
        <form @submit="onSubmit" @submit.prevent>
          <div
            class="flex flex-col justify-center items-center gap-4 px-12 py-6"
          >
            <BaseInput
              :id="'email'"
              v-model="credential.email"
              class="w-full"
              placeholder="Correo"
            />
            <BaseInput
              v-model="credential.password"
              type="password"
              class="w-full"
              placeholder="Contraseña"
            />
            <BaseButton class="w-full py-3" type="submit" @click="login()">
              <template #name>
                <div class="flex items-center justify-center">
                  <IconLock class="w-5 h-5" />
                  <span class="ml-2 text-xs text-center">Iniciar Sesión</span>
                </div>
              </template>
            </BaseButton>
          </div>
        </form>
        <div>
          <p class="text-center text-gray-500 text-sm">
            ¿Olvidaste tu contraseña?
            <a href="#" class="text-blue-500">Recuperala</a>
          </p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconLock } from '@tabler/icons-vue'
import Sweet from 'sweetalert2'
import { useRouter } from 'vue-router'
import config from '~~/utils/config'

const router = useRouter()
definePageMeta({
  layout: 'auth',
  title: 'Login',
  description: 'Login page',
  middleware: ['not-authentication']
})

const credential = reactive({
  email: '',
  password: ''
})
const login = async () => {
  try {
    const { data, error } = await useFetch(
      `${config.BASE_URL}/login`,
      {
        method: 'POST',
        body: {
          email: credential.email,
          password: credential.password
        }
      }
    )
    if (error.value) {
      throw new Error(error.value)
    }
    const authData = {
      token: data.value.token,
      userData: data.value.userData
    }
    console.log(authData)
    window.localStorage.setItem('auth', JSON.stringify(authData))
    Sweet.fire({
      icon: 'success',
      title: 'Bienvenido',
      text: `Hola ${data.value.userData.name}`
    }).then(() => {
      router.push('/')
    })
  } catch (error) {
    Sweet.fire({
      icon: 'error',
      title: 'Error de inicio de sesión',
      text: 'El correo o la contraseña son incorrectos'
    })
    console.log(credential.email, credential.password)
  }
}
</script>
