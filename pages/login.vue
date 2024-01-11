<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { FormError } from '@nuxt/ui/dist/runtime/types'
import config from '@/utils/config'
import type { Auth } from '@/interfaces/auth'

const toast = useToast()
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

interface Credential {
  username: string
  password: string
}

const stateCredentials = reactive<Credential>({
  username: '',
  password: '',
})

const showPassword = ref(false)

watch(
  () => stateCredentials.username,
  (value) => {
    if (value)
      stateCredentials.username = value.trim()
  },
)
async function login() {
  try {
    const res = await $fetch<Auth>(`${config.BASE_URL_API}/auth/login`, {
      method: 'POST',
      body: {
        username: stateCredentials.username.toLowerCase(),
        password: stateCredentials.password,
      },
    })
    const authData = {
      token: res.token,
      userData: res.userData,
    }
    window.localStorage.setItem('auth', JSON.stringify(authData))
    toast.add({
      title: 'Inicio de sesión',
      description: `Inicio de sesión exitoso - Bienvenido ${res.userData.name}`,
      color: 'green',
      timeout: 5000,
      icon: 'heroicons-solid:check-circle',
    })

    if (res.userData._id === '64905f6e4886ea889deeab15')
      router.push('/demos')
    else router.push('/')
  }
  catch (error: any) {
    toast.add({
      title: 'Inicio de sesión',
      description: 'Credenciales incorrectas',
      color: 'red',
      timeout: 5000,
      icon: 'heroicons-solid:exclamation-circle',
    })
  }
}

// Only in this page is light mode
const colorMode = useColorMode()
colorMode.preference = 'light'

function validate(state: Credential): FormError[] {
  const errors: FormError[] = []
  if (!state.username) {
    errors.push({
      path: 'username',
      message: 'El usuario es requerido',
    })
  }
  if (!state.password) {
    errors.push({
      path: 'password',
      message: 'La contraseña es requerida',
    })
  }
  return errors
}
</script>

<template>
  <div class="flex justify-center items-center h-screen mt-2">
    <UCard
      class="px-6 mx-auto xl:w-1/4 lg:w-1/3 md:w-2/4 sm:w-[80%] w-[90%] max-w-[400px] bg-white"
      :ui="{
        background: 'bg-white',
      }"
    >
      <template #header>
        <a class="w-full px-4 py-12" href="https://ingelsa-chile.cl">
          <img
            src="@/static/img/logo_ingelsa.svg"
            loading="eager"
            class="w-full h-full object-contain"
            alt="Plataforma Digital | Ingelsa Chile"
            title="Plataforma Digital | Ingelsa Chile"
          >
        </a>
      </template>
      <UForm :validate="validate" :state="stateCredentials" @submit="login">
        <UFormGroup name="username" label="Nombre de usuario" class="mb-4" required>
          <UInput
            v-model="stateCredentials.username"
            placeholder="Ingrese su usuario"
            icon="i-heroicons-user-circle-20-solid"
            type="text"
            required
          />
        </UFormGroup>
        <UFormGroup name="password" label="Contraseña" required>
          <UInput
            v-model="stateCredentials.password"
            placeholder="Ingrese contraseña"
            icon="i-heroicons-lock-closed-20-solid"
            class="flex-1"
            :type="showPassword ? 'text' : 'password'"
            required
            :ui="{ icon: { trailing: { pointer: '' } } }"
          >
            <template #trailing>
              <UButton color="gray" type="button" variant="link" :icon="showPassword ? 'heroicons-solid:eye-off' : 'heroicons-solid:eye'" @click="showPassword = !showPassword" />
            </template>
          </UInput>
        </UFormGroup>

        <UButton color="gray" icon="fontisto:unlocked" type="submit" variant="solid" size="md" :trailing="false" block class="mt-4 w-full">
          Ingresar
        </UButton>
      </UForm>
    </UCard>
  </div>
</template>
