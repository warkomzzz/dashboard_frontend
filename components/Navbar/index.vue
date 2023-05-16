<template>
  <header class="h-16 items-center relative w-full z-10">
    <div class="flex flex-col h-full justify-center mx-auto px-4 py-3 relative">
      <div
        class="flex items-center justify-between pl-1 relative w-full sm:ml-0 sm:pr-2"
      >
        <div class="flex left-0 relative w-3/4">
          <div class="flex group h-full items-center relative w-12 lg:hidden">
            <button
              class="middle none center flex items-center justify-center rounded-lg p-3 font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              data-ripple-dark="true"
              data-popover-target="notifications-menu"
              @click="toggle"
            >
              <IconMenu2 />
            </button>
          </div>
          <div
            class="flex items-center lg:justify-between justify-end mt-2 w-3/4"
          >
            <img
              class="hidden lg:inline-block rounded-lg w-56 h-14 object-cover"
              src="https://res.cloudinary.com/dwnzoup02/image/upload/c_thumb,h_56,w_230/v1677087397/assets_project/logo_skgykf.jpg"
              alt=""
            />
            <div class="">
              <h3 class="text-xl dark:text-white text-gray-500 font-extrabold">INGELSA DATA I3</h3>
            </div>
          </div>
        </div>
        <div class="hidden gap-1 justify-end items-center lg:flex">
          <div class="w-[150px]">
            <el-select v-model="hourValue" @change="setHour(hourValue)">
              <el-option
                v-for="item in HOURS"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          <div class="w-[150px]">
          <el-select v-model="selected" @change="handleDevices()">
              <el-option
                v-for="item in devicesStore.devices"
                :key="item.dId"
                :label="item.name"
                :value="item.dId"
              />
            </el-select>
          </div>
          <div>
            <button
              class="middle relative none center flex items-center justify-center rounded-lg p-2 font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              data-ripple-dark="true"
              data-popover-target="notifications-menu"
              @click="showNotifications = !showNotifications"
            ><IconBellFilled class="text-gray-500 dark:text-white"/>
            <span class="absolute top-2 right-2 flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
            </button>
            <div v-if="showNotifications" >
              <ul
                role="menu"
                data-popover="notifications-menu"
                data-popover-placement="bottom"
                class="absolute z-10 flex mt-4 hover:bg-slate-50 min-w-[180px] flex-col gap-2 right-20 overflow-auto rounded-md border border-blue-gray-50 bg-white p-3 font-sans text-sm font-normal text-blue-gray-500 shadow-lg shadow-blue-gray-500/10 focus:outline-none"
              >
                <div
                  role="menuitem"
                  class="flex w-full select-none items-center gap-4 rounded-md px-3 py-2 pr-8 pl-2 text-start leading-tight outline-none transition-all hover:bg-blue-gray-50 hover:bg-opacity-80 hover:text-blue-gray-900 focus:bg-blue-gray-50 focus:bg-opacity-80 focus:text-blue-gray-900 active:bg-blue-gray-50 active:bg-opacity-80 active:text-blue-gray-900"
                >
                  <img
                    alt="candice wu"
                    src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=1480&amp;q=80"
                    class="relative inline-block h-12 w-12 !rounded-full object-cover object-center"
                  />
                  <div class="flex flex-col gap-1">
                    <p
                      class="block font-sans text-sm font-normal leading-normal text-gray-700 antialiased"
                    >
                      <span class="font-medium text-blue-gray-900">Wu</span> send
                      you a message
                    </p>
                    <p
                      class="flex items-center gap-1 font-sans text-xs font-light text-gray-600 antialiased"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        aria-hidden="true"
                        class="h-3 w-3"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                      13 minutes ago
                    </p>
                  </div>
                </div>
              </ul>
              <ul
                role="menu"
                data-popover="notifications-menu"
                data-popover-placement="bottom"
                class="absolute z-10 flex mt-4 hover:bg-slate-50 min-w-[180px] flex-col gap-2 right-20 overflow-auto rounded-md border border-blue-gray-50 bg-white p-3 font-sans text-sm font-normal text-blue-gray-500 shadow-lg shadow-blue-gray-500/10 focus:outline-none"
              >
                <div
                  role="menuitem"
                  class="flex w-full select-none items-center gap-4 rounded-md px-3 py-2 pr-8 pl-2 text-start leading-tight outline-none transition-all hover:bg-blue-gray-50 hover:bg-opacity-80 hover:text-blue-gray-900 focus:bg-blue-gray-50 focus:bg-opacity-80 focus:text-blue-gray-900 active:bg-blue-gray-50 active:bg-opacity-80 active:text-blue-gray-900"
                >
                  <img
                    alt="candice wu"
                    src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=1480&amp;q=80"
                    class="relative inline-block h-12 w-12 !rounded-full object-cover object-center"
                  />
                  <div class="flex flex-col gap-1">
                    <p
                      class="block font-sans text-sm font-normal leading-normal text-gray-700 antialiased"
                    >
                      <span class="font-medium text-blue-gray-900">Wu</span> send
                      you a message
                    </p>
                    <p
                      class="flex items-center gap-1 font-sans text-xs font-light text-gray-600 antialiased"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        aria-hidden="true"
                        class="h-3 w-3"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                      13 minutes ago
                    </p>
                  </div>
                </div>
              </ul>
            </div>
          </div>
          <BaseButton class="p-1 flex items-center">
            <template #name>
              <IconLogout size="25" />
              <p class="text-xs">Cerrar sesión</p>
            </template>
          </BaseButton>
        </div>
        <button
          class="middle none center lg:hidden items-center justify-center rounded-lg p-2 font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none flex"
          @click="shownavbar = !shownavbar"
        >
          <IconDotsVertical class="text-lg w-9 leading-none lg:inline" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import {
  IconMenu2,
  IconBellFilled,
  IconDotsVertical,
  IconLogout
} from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { useDevicesStore } from '~~/store/devices'
import { useHoursStore } from '~~/store/hours'

const HOURS = [
  { value: 60, label: '1 hora' },
  { value: 120, label: '2 horas' },
  { value: 180, label: '3 horas' },
  { value: 240, label: '4 horas' },
  { value: 300, label: '5 horas' },
  { value: 360, label: '6 horas' },
  { value: 420, label: '7 horas' },
  { value: 480, label: '8 horas' },
  { value: 540, label: '9 horas' },
  { value: 600, label: '10 horas' },
  { value: 660, label: '11 horas' },
  { value: 720, label: '12 horas' },
  { value: 780, label: '13 horas' },
  { value: 840, label: '14 horas' },
  { value: 900, label: '15 horas' },
  { value: 960, label: '16 horas' },
  { value: 1020, label: '17 horas' },
  { value: 1080, label: '18 horas' },
  { value: 1140, label: '19 horas' },
  { value: 1200, label: '20 horas' },
  { value: 1260, label: '21 horas' },
  { value: 1320, label: '22 horas' },
  { value: 1380, label: '23 horas' },
  { value: 1440, label: '24 horas' }
]

const hourValue = ref(60)
const devicesStore = useDevicesStore()
const userDeviceSelected = computed(() => devicesStore.getSelectedUserDevice)
const selected = ref(userDeviceSelected.value)
const handleDevices = () => {
  try {
    devicesStore.selectDevice(userDeviceSelected.value)
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
}
const setHour = (hour) => {
  useHoursStore().hours = hour
}
const showNotifications = ref(false)
const shownavbar = ref(false)
const toggle = inject('toggle')
</script>
