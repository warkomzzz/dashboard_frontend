<script setup lang="ts">
import { IconLock, IconUserCircle } from '@tabler/icons-vue'
import { useRouter } from 'vue-router'
import { BaseButton, CardContainer, InputComponent } from '@/components/shared'
import config from '@/utils/config'
import type { Auth } from '@/interfaces/auth'

const { $toast } = useNuxtApp()
const route = useRoute()
const router = useRouter()
definePageMeta({
  layout: 'auth',
  middleware: ['not-authentication'],
})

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
  username: '',
  password: '',
})

watch(
  () => credential.username,
  (value) => {
    credential.username = value.trim()
  },
)
watch(
  () => credential.password,
  (value) => {
    credential.password = value.trim()
  },
)
async function login() {
  try {
    const res = await $fetch<Auth>(`${config.BASE_URL_API}/auth/login`, {
      method: 'POST',
      body: {
        username: credential.username.toLowerCase(),
        password: credential.password,
      },
    })
    const authData = {
      token: res.token,
      userData: res.userData,
    }
    window.localStorage.setItem('auth', JSON.stringify(authData))
    $toast({
      node: (() => {
        const node = document.createElement('div')
        node.classList.add(
          'flex',
          'flex-col',
          'gap-1',
          'items-center',
        )
        node.innerHTML = `
          <span class="text-md font-bold">Autenticación exitosa</span>
          <span class="text-xs">Bienvenido ${res.userData.name}</span>
        `
        return node
      })(),
      stopOnFocus: true,
      duration: 3000,
      gravity: 'top',
      position: 'right',
      style: {
        color: '#fff',
        borderRadius: '10px',
        background: 'linear-gradient(to right, #00b09b, #96c93d)',
      },
    })

    if (res.userData._id === '64905f6e4886ea889deeab15')
      router.push('/demos')
    else router.push('/')
  }
  catch (error) {
    $toast({
      node: (() => {
        const node = document.createElement('div')
        node.classList.add(
          'flex',
          'flex-col',
          'gap-1',
          'items-center',
        )
        node.innerHTML = `
          <span class="text-md font-bold">Credenciales incorrectas</span>
          <span class="text-xs">Por favor, intente nuevamente</span>
        `
        return node
      })(),
      duration: 3000,
      gravity: 'top',
      position: 'right',
      style: {
        color: '#fff',
        borderRadius: '10px',
        background: 'linear-gradient(to right, #ff416c, #ff4b2b)',
      },
    })
  }
}
</script>

<template>
  <div class="flex justify-center items-center h-screen mt-2">
    <CardContainer
      class="px-6 mx-auto xl:w-1/4 lg:w-1/3 md:w-2/4 sm:w-[80%] w-[90%]"
    >
      <template #main>
        <a class="w-full p-12" href="https://ingelsa-chile.cl">
          <NuxtImg
            class="w-full"
            provider="cloudinary"
            src="/f_auto,q_auto/v1/assets_project/logo_ingelsa"
            format="webp"
            loading="lazy"
            alt="Plataforma Digital | Ingelsa Chile"
            title="Plataforma Digital | Ingelsa Chile"
          />
        </a>
        <form @submit="onSubmit" @submit.prevent>
          <div
            class="flex flex-col justify-center items-center gap-4 px-12 py-6"
          >
            <InputComponent
              id="username"
              v-model="credential.username"
              class="w-full"
              placeholder="Nombre de usuario"
              type="text"
              form-type="input"
              required
              :icon="IconUserCircle"
            />
            <InputComponent
              id="password"
              v-model="credential.password"
              type="password"
              class="w-full"
              placeholder="Contraseña"
              show-password
              form-type="input"
              required
              :icon="IconLock"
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
      </template>
    </CardContainer>
  </div>
</template>
../stores/auth
