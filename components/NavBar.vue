<script setup lang="ts">
import { IconUserCircle } from '@tabler/icons-vue'
import NotificationList from '@/components/shared/notification/NotificationList.vue'
import MenuIcon from '@/components/assets/icons/MenuIcon.vue'
import SwitchComponent from './shared/SwitchComponent.vue'
import { IconSunFilled } from '@tabler/icons-vue'
import { IconMoonFilled } from '@tabler/icons-vue'
import DropdownComponent from './shared/DropdownComponent.vue'
import { IconLogout } from '@tabler/icons-vue'
import DialogComponent from '@/components/shared/DialogComponent.vue'
import { BaseButton } from './shared'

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
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = 'auto'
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
  <header
    class="bg-darkContent h-auto p-2 px-10 border-b-[1px] border-b-whiteContent flex justify-between items-center"
  >
    <img
      src="@/static/img/logo_ingelsa_negro_Mesa_de_trabajo_1_copia_2_pgrppw.svg"
      alt="app-logo"
      class="h-16 cursor-pointer rounded-md"
      @click="$router.push('/')"
    />
    <h1
      class="text-lg text-whiteContent font-extrabold text-center lg:flex hidden"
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
      class="absolute top-0 left-0 right-0 z-40 lg:z-0 min-h-screen py-24 hidden flex-col items-center peer-checked:flex peer-checked:overflow-y-hidden lg:flex lg:flex-row lg:gap-2 lg:static lg:bg-inherit lg:py-0 lg:min-h-0 bg-slate-800/50 backdrop-blur-lg lg:backdrop-blur-0"
    >
      <DialogComponent
        title="Cierre de sesión"
        message="¿Estás seguro de cerrar sesión?"
        :is-open="isLogout"
        @update:is-open="isLogout = false"
      >
        <template #button>
          <BaseButton color="blue" @click="logout">
            <template #name>
              Cerrar sesión
            </template>
          </BaseButton>
          <BaseButton class="text-primary" @click="isLogout = false">
            <template #name>
              Cancelar
            </template>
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
            name: 'Datos de usaurio',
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
      <SwitchComponent
        v-if="width > 1024"
        v-model="theme"
        :dark-mode="true"
        @update:model-value="!theme"
        :icon-on="IconMoonFilled"
        :icon-off="IconSunFilled"
      />
      <NotificationList color-icon="text-whiteContent" :width="width" />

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
      <SwitchComponent
        v-if="width < 1024"
        v-model="theme"
        :dark-mode="true"
        @update:model-value="!theme"
        :icon-on="IconMoonFilled"
        :icon-off="IconSunFilled"
      />
    </nav>
  </header>
</template>
