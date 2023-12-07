<script setup lang="ts">
import {
  IconUserCircle,
  IconSunFilled,
  IconMoonFilled,
  IconLogout,
} from '@tabler/icons-vue'
import NotificationList from '@/components/shared/notification/NotificationList.vue'
import MenuIcon from '@/components/assets/icons/MenuIcon.vue'
import DropdownComponent from './shared/DropdownComponent.vue'
import DialogComponent from '@/components/shared/DialogComponent.vue'
import { BaseButton } from './shared'
import LogoIngelsaSVG from '~~/static/img/LogoIngelsaSVG.vue'

const theme = useDark()
const { user } = useAuth()
const menu = ref(false)

const width = ref(window.innerWidth)
const height = ref(window.innerHeight)

const updateDimensions = () => {
  width.value = window.innerWidth
  height.value = window.innerHeight
}

watchEffect(() => {
  if (width.value > 1024) {
    menu.value = false
  }
})

watch(menu, (value) => {
  if (value) {
    window.scrollTo(0, 0)
    document.documentElement.style.overflow = 'hidden'
  } else {
    document.documentElement.style.overflow = 'auto'
  }
})
onMounted(() => window.addEventListener('resize', updateDimensions))
onUnmounted(() => window.removeEventListener('resize', updateDimensions))

const isLogout = ref<boolean>(false)

const logout = () => {
  localStorage.clear()
  window.location.href = '/'
}
</script>

<template>
  <div class="sticky top-0">

    <header
      class="bg-whiteContent dark:bg-darkContent h-auto p-2 px-10 flex justify-between items-center z-[9999]"
    >
      <LogoIngelsaSVG @click="$router.push('/')" class="h-16 cursor-pointer rounded-md"/>
      <h1
        class="text-lg text-darkCard dark:text-whiteContent font-extrabold text-center lg:flex hidden"
      >
        INGELSA DATA I3 V2.1
      </h1>
      <input
        id="menu"
        v-model="menu"
        hidden
        type="checkbox"
        class="peer hidden"
      />
      <label
        for="menu"
        class="relative z-50 lg:hidden peer-checked:[&>div>.first]:hidden peer-checked:[&>div>.last]:block"
      >
        <MenuIcon />
      </label>
      <nav
        class="absolute top-0 left-0 right-0 z-40 lg:z-0 min-h-screen py-24 hidden flex-col items-center peer-checked:flex peer-checked:overflow-hidden lg:flex lg:flex-row lg:gap-1 lg:static lg:bg-inherit lg:py-0 lg:min-h-0 bg-slate-800/50 backdrop-blur-lg lg:backdrop-blur-0"
      >
        <DialogComponent
          title="Cierre de sesión"
          message="¿Estás seguro de cerrar sesión?"
          :is-open="isLogout"
          @update:is-open="isLogout = false"
        >
          <template #button>
            <BaseButton color="blue" @click="logout">
              <template #name> Cerrar sesión </template>
            </BaseButton>
            <BaseButton class="text-primary" @click="isLogout = false">
              <template #name> Cancelar </template>
            </BaseButton>
          </template>
        </DialogComponent>
        <DropdownComponent
          v-if="
            width > 1024 &&
            $route.path !== '/trazabilidad-y-gestion-activos/registrar'
          "
          :options="[
            {
              name: 'Datos de usuario',
              icon: IconUserCircle,
              function: () => $router.push('/usuario'),
            },
            {
              name: 'Cerrar sesión',
              icon: IconLogout,
              function: () => (isLogout = true),
            },
          ]"
          :title="user.userData.name"
        />
        <Button
          class="inline-flex w-full justify-center items-center rounded-md px-4 py-2 text-sm font-medium text-white dark:hover:bg-black/30 hover:bg-[#D6DAE7] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
          @click="theme = !theme"
          >
          <IconMoonFilled v-if="!theme" class="w-5 h-5 text-darkCard" />
          <IconSunFilled v-if="theme" class="w-5 h-5" />
        </Button>
        <NotificationList color-icon="dark:text-whiteContent text-darkContent " :width="width" />

        <span
          class="rounded-lg static lg:hidden text-whiteContent/70 p-2 text-center cursor-pointer transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          @click="$router.push('/usuario')"
          >Datos Personales</span
        >
        <span
          class="rounded-lg static lg:hidden text-whiteContent/70 p-2 text-center cursor-pointer transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          @click="logout()"
          >Cerrar Sesión</span
        >
        <Button
          v-if="width < 1024"
          class="inline-flex w-full justify-center items-center rounded-md px-4 py-2 text-sm font-medium text-white dark:hover:bg-black/30 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
          @click="theme = !theme"
          >
          <IconMoonFilled v-if="!theme" class="w-5 h-5 text-darkCard" />
          <IconSunFilled v-if="theme" class="w-5 h-5" />
        </Button>
      </nav>
    </header>
    <hr class="w-full h-px mx-0 bg-transparent border-0 opacity-25 bg-gradient-to-r from-transparent via-black/40 to-transparent dark:bg-gradient-to-r dark:from-transparent dark:via-white dark:to-transparent"/>
  </div>
</template>
