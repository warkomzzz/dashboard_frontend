<script setup lang="ts">
import { useDevice } from '@/composables/useDevice'
import { useHoursStore } from '@/stores/hours'
import { useTurnsStore } from '@/stores/turns'
import NotificationList from '@/components/shared/notification/NotificationList.vue'
import { HOURS, TURNS } from '@/utils/constant'
import MenuIcon from '@/components/assets/icons/MenuIcon.vue'

const dateRangeReport = ref<{ start: Date, end: Date }>();
const date = ref(new Date());

const label = computed(() =>
  date.value.toLocaleDateString('es-CL', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }),
);

// Aquí puedes emitir o manejar la lógica para filtrar con base en el rango de fechas seleccionado
function handleDateChange(newRange: { start: Date; end: Date }) {
  dateRangeReport.value = newRange;
  console.log('Rango de fechas seleccionado:', newRange);
}

const { deviceSelected, screens, getSelectedScreen, screenName } = useDevice()
const { signOut } = useAuth()

const menu = ref(false)
const { width } = useWindowSize()
const colorMode = useColorMode()
const route = useRoute();

const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set() {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
  },
})

const state = inject<any>('state')
const windowMediaQuery = window.matchMedia('(min-width: 1024px)')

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

const hourValue = ref<number>(60)
const turnValue = ref<string>('todos')
const isLogout = ref<boolean>(false)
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
        v-model="menu"
        hidden
        type="checkbox"
        class="hidden peer"
      >
      <label
        for="menu"
        class="relative z-50 lg:hidden peer-checked:[&>div>.first]:hidden peer-checked:[&>div>.last]:block [&>div>.first]:stroke-darkCard dark:[&>div>.first]:stroke-whiteContent"
      >
        <MenuIcon class="p-3 hover:cursor-pointer" @click="menu = !menu" />
      </label>
      <h1
        class="font-extrabold text-center hidden lg:inline-block flex-1 text-darkCard dark:text-whiteContent text-lg"
      >
        {{ deviceSelected?.name.toUpperCase() }}
      </h1>
      <nav
        class="absolute top-0 left-0 right-0 z-40 min-h-screen py-24 hidden flex-col items-center peer-checked:flex peer-checked:overflow-y-hidden lg:flex lg:flex-row gap-2 lg:static lg:bg-inherit lg:py-0 lg:min-h-0 bg-slate-800/50 backdrop-blur-lg lg:backdrop-blur-0"
      >
        <h1
          class="font-bold text-center lg:hidden inline-block text-whiteContent/70 text-lg"
        >
          {{ deviceSelected?.name.toUpperCase() }}
        </h1>
        <USelect
          v-if=" screens && screens.length > 1 && route.fullPath === '/iot'"
          v-model="screenName"
          :options="screens ?? []"
          option-attribute="name"
          value-attribute="name"
          placeholder="Seleccione Pantalla"
          class="xl:w-[400px]"
          @update:model-value="getSelectedScreen(screenName!)"
        />
        <USelect
          v-if="route.fullPath === '/iot' && screenName !== '⚠️REPORTE DE TUNELES⚠️- En revisión'"
          v-model="hourValue"
          option-attribute="label"
          :options="HOURS"
          placeholder="Seleccione Horas"
          class="w-[150px]"
          @update:model-value="useHoursStore().setHour(hourValue)"
        />
        <USelect
          v-if="route.fullPath === '/iot' && screenName === '⚠️REPORTE DE TUNELES⚠️- En revisión'"
          v-model="turnValue"
          option-attribute="label"
          :options="TURNS"
          placeholder="Seleccione Turno"
          class="w-[150px]"
          @update:model-value="useTurnsStore().setTurn(turnValue)"
        />
        <!-- Botón de calendario -->
        <!-- <div class="relative">
          <UPopover :popper="{ placement: 'bottom' }">
            <UButton icon="i-heroicons-calendar-days-20-solid" color="white" :label="label" />

            <template #panel>
              <VDatePicker
                v-model.range="dateRangeReport"
                trim-weeks
                :first-day-of-week="2"
                :range="true"
                @update:model-value="handleDateChange"
              />
            </template>
          </UPopover>
        </div> -->
        <UButton color="gray" :leading-icon="isDark ? 'i-heroicons-solid-sun' : 'i-heroicons-solid-moon'" class="block lg:hidden flex" @click="isDark = !isDark">
          {{ `Modo ${isDark ? 'claro' : 'oscuro'}` }}
        </UButton>
        <NotificationList v-if="width < 1024" />
        <UButton class="static lg:hidden" icon="i-heroicons-solid-logout" color="gray" @click="isLogout = true">
          Cerrar Sesión
        </UButton>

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
          class="lg:flex items-center justify-center hidden mr-4"
          variant="solid"
          color="gray"
          icon="i-heroicons-solid-logout"
          @click="isLogout = true"
        />
      </nav>
    </div>
  </header>
</template>
