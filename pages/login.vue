<script setup lang="ts">
import { IconLock } from '@tabler/icons-vue'
import Sweet from 'sweetalert2'
import { useRouter } from 'vue-router'
import CardContainer from '@/components/shared/CardContainer.vue'
import config from '~~/utils/config'
import BaseButton from '@/components/shared/BaseButton.vue'

const router = useRouter()
definePageMeta({
  layout: 'auth',
  middleware: ['not-authentication'],
})

const route = useRoute()

useHead({
  title: 'Inicio de sesión',
  meta: [
    { name: 'description', content: 'Seccion de autenticación' },
    { name: 'keywords', content: 'login, electrónica, IoT, ingelsa chile' },
  ],
  htmlAttrs: { lang: 'es_CL' },
  link: [
    {
      rel: 'canonical',
      href: `${useRuntimeConfig().siteUrl}${route.fullPath}`,
    },
  ],
})

const credential = reactive({
  email: '',
  password: '',
})
const login = async () => {
  try {
    const { data, error } = await useFetch(`${config.BASE_URL_API}/login`, {
      method: 'POST',
      body: {
        email: credential.email,
        password: credential.password,
      },
    })
    if (error.value) {
      throw new Error(error.value.message)
    }

    const authData = {
      token: data.value.token,
      userData: data.value.userData,
    }
    window.localStorage.setItem('auth', JSON.stringify(authData))
    Sweet.fire({
      icon: 'success',
      title: 'Bienvenido',
      text: `Hola ${data.value.userData.name}`,
    }).then(() => {
      router.push('/')
    })
  } catch (error) {
    Sweet.fire({
      icon: 'error',
      title: 'Error de inicio de sesión',
      text: 'El correo o la contraseña son incorrectos',
    })
  }
}
</script>

<template>
  <div class="flex justify-center items-center h-screen">
    <CardContainer
      class="px-6 mx-auto xl:w-1/4 lg:w-1/3 md:w-2/4 sm:w-[80%] w-[90%]"
    >
      <template #main>
        <div class="w-full px-4">
          <img
            class="w-full"
            src="https://res.cloudinary.com/dwnzoup02/image/upload/v1677087397/assets_project/logo_skgykf.jpg"
            alt="Plataforma Digital | Ingelsa Chile"
            title="Plataforma Digital | Ingelsa Chile"
          />
        </div>
        <form @submit="onSubmit" @submit.prevent>
          <div
            class="flex flex-col justify-center items-center gap-4 px-12 py-6"
          >
            <el-input
              :id="'email'"
              v-model="credential.email"
              class="w-full"
              placeholder="Nombre de usuario"
            />
            <el-input
              v-model="credential.password"
              type="password"
              class="w-full"
              placeholder="Contraseña"
              show-password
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
    </CardContainer>
  </div>
</template>
