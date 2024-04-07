<script setup lang="ts">
import BaseButton from '@/components/shared/BaseButton.vue'
import NotificationList from '@/components/shared/notification/NotificationList.vue'
import MenuIcon from '@/components/assets/icons/MenuIcon.vue'
import DialogComponent from '@/components/shared/DialogComponent.vue'

const menu = ref(false)
const { data: user, signOut } = useAuth()
const { width } = useWindowSize()
const router = useRouter()
const state = inject<any>('state')
  const colorMode = useColorMode()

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


const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set() {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
  },
})

const itemsDropDown = [
  [{
    label: 'Perfil de usuario',
    icon: 'i-heroicons-solid-user-circle',
    click: () => router.push('/usuario'),
  }, {
    label: 'Cerrar sesión',
    icon: 'i-heroicons-solid-logout',
    click: () => {
      isLogout.value = true
    },
  }],
]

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

watch(menu, (value) => {
  if (value) {
    window.scrollTo(0, 0)
    document.body.style.overflow = 'hidden'
  }
  else {
    document.body.style.overflow = 'auto'
  }
})

const isLogout = ref<boolean>(false)

function logout() {
  localStorage.clear()
  window.location.href = '/'
}

const toggle = inject<any>('toggle')
</script>

<template>
  <header class="h-12 flex justify-end relative w-full z-[9999]">
    <UModal v-model="isLogout">
          <UCard class="dark:bg-darkCard">
            <div class="items-center">
              <div class="flex mb-2 gap-2 items-center">
                <UIcon name="i-fluent-chat-warning-16-filled" class="text-orange-500 w-8 h-8" />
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
                <UButton color="blue" variant="solid" @click="signOut({ callbackUrl: '/login', external: true })">
                  Cerrar sesión
                </UButton>
                <UButton color="white" variant="solid" @click="isLogout = false">
                  Cancelar
                </UButton>
              </div>
            </template>
          </UCard>
        </UModal>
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
    <div
      class="flex items-center justify-between xl:justify-end pl-1 relative w-full sm:ml-0 sm:pr-2 pt-2 xl:w-[calc(100%-238px)]"
    >
    <UButton
        variant="ghost"
        color="white"
        class="bg-darkCard text-white hover:bg-darkContent none transition-all disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none xl:hidden"
        :icon="state.open ? 'i-heroicons-bars-3-16-solid' : 'i-heroicons-bars-3-center-left-16-solid'"
        :class="state.open ? 'translate-x-60' : 'translate-x-3 bg-transparent dark:text-whiteContent text-darkContent hover:text-whiteContent'"
        @click="toggle"
      />
      <input
        id="menu"
        v-model="menu"
        hidden
        type="checkbox"
        class="hidden peer"
      >
      <label
        for="menu"
        class="relative z-50 lg:hidden peer-checked:[&>div>.first]:hidden peer-checked:[&>div>.last]:block [&>div>.first]:stroke-darkCard dark:[&>div>.first]:stroke-whiteContent"
      >
        <MenuIcon class="p-3" />
      </label>
      <h1
        class="font-extrabold text-center hidden lg:inline-block flex-1 text-darkContent dark:text-whiteContent text-lg"
      >
        INGELSA DATA I3
      </h1>
      <nav
        class="absolute top-0 left-0 right-0 z-40 min-h-screen py-24 hidden flex-col items-center peer-checked:flex peer-checked:overflow-y-hidden lg:flex lg:flex-row gap-2 lg:static lg:bg-inherit lg:py-0 lg:min-h-0 bg-slate-800/50 backdrop-blur-lg lg:backdrop-blur-0"
      >
        <h1
          class="font-bold text-center lg:hidden inline-block text-whiteContent/70 text-lg"
        >
          INGELSA DATA I3
        </h1>

        <div class="flex items-center">
          <UDropdown :items="itemsDropDown" :popper="{ placement: 'bottom-end' }" class="hidden lg:block">
            <UButton color="white" variant="ghost" :label="user?.name" trailing-icon="i-heroicons-chevron-down-20-solid" />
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
            color="gray"
            :icon="menu ? 'i-heroicons-solid-x' : 'i-heroicons-solid-menu'"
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
            <UButton color="gray" :leading-icon="isDark ? 'i-heroicons-solid-sun' : 'i-heroicons-solid-moon'" @click="isDark = !isDark">
              {{ `Modo ${isDark ? 'claro' : 'oscuro'}` }}
            </UButton>
            <UButton color="gray" leading-icon="i-heroicons-solid-logout" @click="isLogout = true">
              Cerrar sesión
            </UButton>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>
