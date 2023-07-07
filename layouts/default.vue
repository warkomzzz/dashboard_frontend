<script setup lang="ts">
import { IconDotsVertical, IconUserCircle } from '@tabler/icons-vue'
import es from 'element-plus/dist/locale/es.mjs'
import { Sunny, Moon, ArrowDown } from '@element-plus/icons-vue'
import 'element-plus/theme-chalk/dark/css-vars.css'
import { ElNotification } from 'element-plus'
import { io } from 'socket.io-client'
import Swal from 'sweetalert2'
import config from '../utils/config'
import { useAuth } from '../composables/useAuth'
import eventBus from '@/utils/eventBus'
import NotificationList from '~~/components/shared/notification/NotificationList.vue'

interface Data {
  plantId: string
  dId: string
  variable: string
  value: number
  deviceName: string
}

const theme = useDark()
const open = ref(false)

useHead({
  titleTemplate: (productCategory) => {
    return productCategory
      ? `${productCategory} - Ingelsa Chile`
      : 'Ingelsa Chile'
  },
})

const width = ref(window.innerWidth)
const height = ref(window.innerHeight)

const updateDimensions = () => {
  width.value = window.innerWidth
  height.value = window.innerHeight
}

onMounted(() => window.addEventListener('resize', updateDimensions))

const { user } = useAuth()
const socket = io(config.BASE_URL, {
  extraHeaders: {
    'x-token': `${user.value.token}`,
  },
})

socket.on('connect', () => {
  console.log('Connected')
})

socket.on(`${user.value.userData.plantId}/sdata`, (data: Data) => {
  eventBus.emit(`${data.plantId}/${data.dId}/${data.variable}/actdata`, data)
})

socket.on('disconnect', () => {
  console.log('socket disconnected')
})

socket.on(`${user.value.userData.plantId}/notif`, (data: Data) => {
  ElNotification({
    title: 'Anomalia Detectada',
    message: `El dispositivo ${data.deviceName} ha detectado una anomalia.`,
    type: 'warning',
  })
})
useGlobal()

onUnmounted(() => {
  window.removeEventListener('resize', updateDimensions)
  eventBus.off('mqtt-send')
  socket.disconnect()
})

const logout = () => {
  Swal.fire({
    title: '¿Estás seguro?',
    text: 'Cerrarás sesión',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Si, cerrar sesión',
    cancelButtonText: 'No, cancelar',
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.clear()
      window.location.href = '/'
    }
  })
}
</script>

<template>
  <el-config-provider :locale="es">
    <div
      class="h-auto flex flex-col justify-between bg-white dark:bg-darkContent"
    >
      <header
        class="bg-darkContent h-auto p-2 px-10 border-b-[1px] border-b-white flex justify-between items-center"
      >
        <img
          src="@/static/img/logo_ingelsa_negro_Mesa_de_trabajo_1_copia_2_pgrppw.svg"
          alt="app-logo"
          class="w-48 h-20 cursor-pointer rounded-md"
          @click="$router.push('/')"
        />
        <h1
          class="text-xl text-white font-extrabold text-center lg:flex hidden"
        >
          INGELSA DATA I3 V2.1
        </h1>
        <div
          class="z-10 font-sans text-xs font-bold uppercase absolute lg:flex lg:items-center lg:w-auto lg:static lg:bg-transparent lg:shadow-none top-24 right-0 w-full sm:w-auto backdrop-blur-2xl bg-darkContent shadow-blur lg:p-0 p-5 flex lg:flex-row flex-col items-center justify-end rounded-bl-md rounded-br-md"
          :class="open ? 'flex' : 'hidden'"
        >
          <el-dropdown v-if="width > 1024" class="mr-4">
            <span class="el-dropdown-link flex items-center text-slate-300">
              <IconUserCircle class="mr-2" />
              {{ user.userData.name }}
              <el-icon class="el-icon--right">
                <arrow-down />
              </el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/usuario')"
                  >Datos Personales</el-dropdown-item
                >
                <el-dropdown-item @click="logout()"
                  >Cerrar Sesión</el-dropdown-item
                >
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <el-switch
            v-if="width > 1024"
            v-model:model-value="theme"
            :active-icon="Moon"
            border-color="white"
            size="large"
            :inactive-icon="Sunny"
            inline-prompt
            style="--el-switch-on-color: #000; --el-switch-off-color: none"
          />

          <NotificationList color-icon="text-white" :width="width" />

          <span
            class="w-full rounded-lg static lg:hidden text-slate-300 p-2 text-center cursor-pointer transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            @click="$router.push('/usuario')"
            >Datos Personales</span
          >
          <span
            class="w-full rounded-lg static lg:hidden text-slate-300 p-2 text-center cursor-pointer transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            @click="logout()"
            >Cerrar Sesión</span
          >
          <el-switch
            v-if="width < 1024"
            v-model:model-value="theme"
            :active-icon="Moon"
            border-color="white"
            size="large"
            :inactive-icon="Sunny"
            inline-prompt
            style="--el-switch-on-color: #000; --el-switch-off-color: none"
          />
        </div>
        <button
          class="lg:hidden text-lg w-9 leading-none p-2 font-bold text-slate-300 rounded-lg uppercase transition-all hover:bg-slate-500/10 active:bg-slate-500/30"
          @click="open = !open"
        >
          <IconDotsVertical class="inline" />
        </button>
      </header>
      <slot />
      <footer class="from-blue-800 h-auto w-full">
        <hr class="mb-4 border-b-1 border-blueGray-200" />
        <h3 class="pb-4 text-[#64748b] dark:text-white text-center">
          Copyright © 2023 Ingelsa Chile 2023
        </h3>
      </footer>
    </div>
  </el-config-provider>
</template>
