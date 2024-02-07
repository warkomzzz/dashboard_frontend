<script setup lang="ts">
import NotificationList from '@/components/shared/notification/NotificationList.vue'
import LogoIngelsaSVG from '~~/static/img/LogoIngelsaSVG.vue'

const { user } = useAuth()
const menu = ref(false)
const router = useRouter()
const { width } = useWindowSize()
const colorMode = useColorMode()

const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set() {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
  },
})
const isLogout = ref<boolean>(false)
const itemsDropDown = [
  [{
    label: 'Perfil de usuario',
    icon: 'heroicons-solid:user-circle',
    click: () => router.push('/usuario'),
  }, {
    label: 'Cerrar sesión',
    icon: 'heroicons-solid:logout',
    click: () => {
      isLogout.value = true
    },
  }],
]

const windowMediaQuery = window.matchMedia('(min-width: 1024px)')

watch(menu, (value) => {
  if (value) {
    window.scrollTo(0, 0)
    document.documentElement.style.overflow = 'hidden'
  }
  else {
    document.documentElement.style.overflow = 'auto'
  }
})

watch(isDark, (value) => {
  localStorage.setItem('theme', value ? 'dark' : 'light')
})

onMounted(() => {
  windowMediaQuery.addEventListener('change', (event) => {
    if (event.matches)
      menu.value = false
  })
  colorMode.preference = localStorage.getItem('theme') as string
},
)
onUnmounted(() => windowMediaQuery.removeEventListener('change', (event) => {
  if (event.matches)
    menu.value = false
}))

function logout() {
  localStorage.removeItem('auth')
  window.location.href = '/'
}
</script>

<template>
  <div>
    <header
      class="bg-background/75 backdrop-blur border-b border-gray-200 dark:border-gray-800 -mb-px sticky top-0 z-50 lg:mb-0 lg:border-0"
    >
      <div class="mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-3 h-[64px]">
        <LogoIngelsaSVG class="h-16 cursor-pointer rounded-md" @click="$router.push('/')" />
        <h1
          class="text-lg text-darkCard dark:text-whiteContent font-extrabold text-center lg:flex hidden"
        >
          INGELSA DATA I3 V2.1
        </h1>
        <UModal v-model="isLogout">
          <UCard class="dark:bg-darkCard">
            <div class="items-center">
              <div class="flex mb-2 gap-2 items-center">
                <UIcon name="fluent:chat-warning-16-filled" class="text-orange-500 w-8 h-8" />
                <h4 class="text-xl font-bold dark:text-whiteContent text-grayColor">
                  Cierre de sesión
                </h4>
              </div>
              <p class="text-left">
                ¿Estás seguro de cerrar sesión?
              </p>
            </div>

            <template #footer>
              <div class="flex items-center justify-end gap-2">
                <UButton color="blue" variant="solid" @click="logout">
                  Cerrar sesión
                </UButton>
                <UButton color="white" variant="solid" @click="isLogout = false">
                  Cancelar
                </UButton>
              </div>
            </template>
          </UCard>
        </UModal>
        <div class="flex items-center">
          <UDropdown :items="itemsDropDown" :popper="{ placement: 'bottom-end' }" class="hidden lg:block">
            <UButton color="white" variant="ghost" :label="user.userData.name" trailing-icon="i-heroicons-chevron-down-20-solid" />
          </UDropdown>

          <UTooltip text="Buscar documento" class="hidden lg:block">
            <SearchComponent />
          </UTooltip>
          <UTooltip :text="`Cambiar a modo ${isDark ? 'claro' : 'oscuro'}`" class="hidden lg:block">
            <UButton
              :icon="isDark ? 'i-heroicons-moon-20-solid' : 'i-heroicons-sun-20-solid'"
              color="gray"
              variant="ghost"
              aria-label="Theme"
              @click="isDark = !isDark"
            />
          </UTooltip>
          <NotificationList v-if="width > 1024" />
          <UButton
            color="white"
            :icon="menu ? 'heroicons-solid:x' : 'heroicons-solid:menu'"
            class="z-50 block lg:hidden"
            :class="menu ? 'bg-gray-200 dark:bg-gray-800' : ''"
            variant="ghost"
            aria-label="Menu"
            @click="menu = !menu"
          />
          <div
            class="absolute top-0 left-0 w-screen h-screen bg-black/50 z-40 flex flex-col pt-10 items-center gap-2"
            :class="menu ? 'block' : 'hidden'"
          >
            <NotificationList />
            <SearchComponent />
            <UButton color="white" :leading-icon="isDark ? 'heroicons-solid:sun' : 'heroicons-solid:moon'" @click="isDark = !isDark">
              {{ `Modo ${isDark ? 'claro' : 'oscuro'}` }}
            </UButton>
            <UButton color="white" leading-icon="heroicons-solid:logout" @click="isLogout = true">
              Cerrar sesión
            </UButton>
          </div>
        </div>
      </div>
    </header>
    <hr class="w-full h-px mx-0 bg-transparent border-0 opacity-25 bg-gradient-to-r from-transparent via-black/40 to-transparent dark:bg-gradient-to-r dark:from-transparent dark:via-white dark:to-transparent">
  </div>
</template>
