<template>
  <header class="h-16 items-center relative w-full z-[9999]">
    <div class="flex flex-col h-full justify-center mx-auto px-4 py-3 relative">
      <div
        class="flex items-center justify-between pl-1 relative w-full sm:ml-0 sm:pr-2"
      >
        <div class="flex items-center left-0 relative w-3/4">
          <div class="flex group h-full relative w-12 lg:hidden">
            <button
              class="middle none center flex justify-center rounded-lg p-3 font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              data-ripple-dark="true"
              data-popover-target="notifications-menu"
              @click="toggle"
            >
              <IconMenu2 />
            </button>
          </div>
          <div
            class="flex items-center lg:justify-between justify-end mt-2 w-full"
          >
            <img
              class="hidden lg:inline-block rounded-lg w-56 h-14 object-cover"
              :src="deviceSelected?.logoImageUrl"
              alt="logo"
            />
            <div class="flex-1">
              <h3
                class="text-xl dark:text-white text-gray-500 font-extrabold text-center"
              >
                INGELSA DATA I3 V2.1
              </h3>
            </div>
          </div>
        </div>
        <div
          :class="open ? 'block' : 'hidden'"
          class="absolute dark:bg-slate-900/10 lg:static top-16 w-full sm:w-auto dark:shadow-dark-blur flex-col lg:flex-row gap-2 backdrop-blur-2xl bg-white/10 shadow-blur lg:bg-transparent p-5 lg:p-0 right-0 flex-grow flex lg:flex lg:items-center items-center justify-end lg:w-auto rounded-md"
        >
          <img
            class="inline-block lg:hidden rounded-lg w-56 h-14 object-cover"
            :src="deviceSelected?.logoImageUrl"
            alt="logo"
          />
          <el-select
            v-if="$route.fullPath === '/'"
            v-model="hourValue"
            class="w-full sm:w-[150px]"
            @change="useHoursStore().setHour(hourValue)"
          >
            <el-option
              v-for="item in HOURS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-if="
              user.userData.role === 'supervisor' &&
              ($route.fullPath === '/' || $route.fullPath === '/data')
            "
            v-model="selected"
            class="w-full sm:w-[150px]"
            @change="handleDevices()"
          >
            <el-option
              v-for="item in devices"
              :key="item.dId"
              :label="item.name"
              :value="item.dId"
            />
          </el-select>
          <NotificationList />
          <BaseButton
            class="p-1 flex items-center justify-center"
            color=""
            @click="logout()"
          >
            <template #name>
              <IconLogout size="25" />
              <p class="text-xs">Cerrar sesión</p>
            </template>
          </BaseButton>
        </div>
        <button
          class="middle none center lg:hidden items-center justify-center rounded-lg p-2 font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none flex"
          @click="open = !open"
        >
          <IconDotsVertical class="text-lg w-9 leading-none lg:inline" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { IconMenu2, IconDotsVertical, IconLogout } from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { useDevice } from '../../composables/useDevice'

import { useAuth } from '../../composables/useAuth'
import { useHoursStore } from '~~/store/hours'

import { HOURS } from '~~/utils/constant'

const { deviceSelected, devices } = useDevice()
const { user } = useAuth()

const hourValue = ref<number>(60)
/* const selected = ref(devicesStore.getSelectedUserDevice.dId) */
/* const handleDevices = () => {
  try {
    devicesStore.selectDeviceBySupervisor(selected.value)
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
} */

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

const toggle = inject('toggle')
const open = ref(false)
</script>
