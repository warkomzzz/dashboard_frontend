<script setup lang="ts">
import type { FormError } from '@nuxt/ui/dist/runtime/types'

const route = useRoute()
const router = useRouter()
definePageMeta({
  layout: 'auth',
  middleware: ['auth'],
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

const { login, authenticated, user } = useAuth()
async function authentication() {
  await login(stateCredentials)
  console.log('authenticated', authenticated.value)
  if (authenticated.value) {
    console.log('authenticated')
    if (user.value && user.value.userData && user.value.userData.isDemo)
      return router.push('/demos')
    return router.push('/')
  }
  console.log('not authenticated')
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
      <UForm :validate="validate" :state="stateCredentials" @submit="authentication">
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
