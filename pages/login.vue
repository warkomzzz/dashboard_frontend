<script setup lang="ts">
import { IconLock } from '@tabler/icons-vue';
import Sweet from 'sweetalert2';
import { useRouter } from 'vue-router';
import CardContainer from '@/components/shared/CardContainer.vue';
import config from '@/utils/config';
import BaseButton from '@/components/shared/BaseButton.vue';
import { Auth } from '@/interfaces/auth';
const route = useRoute();
const router = useRouter();
definePageMeta({
  layout: 'auth',
  middleware: ['not-authentication'],
});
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
});

const credential = reactive({
  username: '',
  password: '',
});

watch(
  () => credential.username,
  (value) => {
    credential.username = value.trim();
  },
);
watch(
  () => credential.password,
  (value) => {
    credential.password = value.trim();
  },
);
const login = async () => {
  try {
    const res = await $fetch<Auth>(`${config.BASE_URL_API}/auth/login`, {
      method: 'POST',
      body: {
        username: credential.username.toLowerCase(),
        password: credential.password,
      },
    });
    const authData = {
      token: res.token,
      userData: res.userData,
    };
    window.localStorage.setItem('auth', JSON.stringify(authData));
    Sweet.fire({
      icon: 'success',
      title: 'Bienvenido',
      text: `Hola ${res.userData.name}`,
    }).then(() => {
      router.push('/');
    });
  } catch (error) {
    Sweet.fire({
      icon: 'error',
      title: 'Error de inicio de sesión',
      text: 'El correo o la contraseña son incorrectos',
    });
  }
};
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
              :id="'username'"
              v-model="credential.username"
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
