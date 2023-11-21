<script setup lang="ts">
import { IconLock } from '@tabler/icons-vue';
import { useRouter } from 'vue-router';
import CardContainer from '@/components/shared/CardContainer.vue';
import config from '@/utils/config';
import BaseButton from '@/components/shared/BaseButton.vue';
import InputComponent from '@/components/shared/InputComponent.vue';
import { Auth } from '@/interfaces/auth';
import { IconUserCircle } from '@tabler/icons-vue';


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
    console.log(credential);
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
    ElNotification({
      title: 'Autenticación exitosa',
      message: `Bienvenido ${res.userData.name}`,
      type: 'success',
    });
    if(res.userData._id === '64905f6e4886ea889deeab15')
      router.push('/demos');
    else
      router.push('/');
  } catch (error) {
    ElNotification({
      title: 'Error iniciando sesión',
      message: 'Correo o contraseña incorrecta',
      type: 'error',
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
        <a class="w-full p-12" href="https://ingelsa-chile.cl">
          <img
            class="w-full"
            src="@/static/img/logo_ingelsa.png"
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
              v-model="credential.password"
              type="password"
              class="w-full"
              placeholder="Contraseña"
              show-password
              form-type="input"
              required
              id="password"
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
