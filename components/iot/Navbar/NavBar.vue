<script setup lang="ts">
import { IconMenu2, IconLogout } from '@tabler/icons-vue';
import Swal from 'sweetalert2';
import { useDevice } from '@/composables/useDevice';
import { useHoursStore } from '@/store/hours';
import BaseButton from '@/components/shared/BaseButton.vue';
import NotificationList from '@/components/shared/notification/NotificationList.vue';

import { HOURS } from '@/utils/constant';
import MenuIcon from '@/components/assets/icons/MenuIcon.vue';

const { deviceSelected } = useDevice();

const menu = ref(false);

const width = ref(window.innerWidth);
const height = ref(window.innerHeight);

const updateDimensions = () => {
  width.value = window.innerWidth;
  height.value = window.innerHeight;
};

onMounted(() => window.addEventListener('resize', updateDimensions));
onUnmounted(() => window.removeEventListener('resize', updateDimensions));

watch(menu, (value) => {
  if (value) {
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
});

const hourValue = ref<number>(60);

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
      localStorage.clear();
      window.location.href = '/';
    }
  });
};

const toggle = inject<any>('toggle');
</script>

<template>
  <header class="h-16 items-center relative w-full z-[9999]">
    <div class="flex flex-col h-full justify-center mx-auto py-3 relative">
      <div
        class="flex items-center justify-between pl-1 relative w-full sm:ml-0 sm:pr-2"
      >
        <div class="flex items-center left-0 relative w-full">
          <div class="flex group h-full relative w-12 xl:hidden">
            <button
              class="middle none center flex justify-center rounded-lg p-3 font-sans text-xs font-bold uppercase dark:text-slate-300 text-[#0f182c] transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              data-ripple-dark="true"
              data-popover-target="notifications-menu"
              @click="toggle"
            >
              <IconMenu2 />
            </button>
          </div>
          <div
            class="relative flex items-center mt-2 w-full flex-1 justify-around"
          >
            <img
              class="hidden xl:inline-block lg:absolute rounded-lg w-56 h-14 object-cover left-4"
              :src="deviceSelected?.client.logoImageUrl"
              alt="logo"
            />
            <div class="hidden lg:inline-block"></div>
            <h3
              class="text-xl dark:text-white text-gray-500 font-extrabold text-center"
            >
              {{ deviceSelected?.client.plants[0].name.toUpperCase() }}
            </h3>
          </div>
        </div>
        <input
          id="menu"
          v-model="menu"
          hidden
          type="checkbox"
          class="hidden peer"
        />
        <label
          for="menu"
          class="relative z-50 lg:hidden peer-checked:[&>div>.first]:hidden peer-checked:[&>div>.last]:block [&>div>.first]:stroke-[#0f182c] dark:[&>div>.first]:stroke-slate-300"
        >
          <MenuIcon class="p-3" />
        </label>
        <nav
          class="absolute top-0 left-0 right-0 z-40 min-h-screen py-24 hidden flex-col items-center peer-checked:flex peer-checked:overflow-y-hidden lg:flex lg:flex-row gap-4 lg:static lg:bg-inherit lg:py-0 lg:min-h-0 bg-slate-800/50 backdrop-blur-lg lg:backdrop-blur-0"
        >
          <img
            class="inline-block lg:hidden rounded-lg w-56 h-14 object-cover"
            :src="deviceSelected?.client.logoImageUrl"
            alt="logo"
          />
          <el-select
            v-if="$route.fullPath === '/iot'"
            v-model="hourValue"
            class="w-[150px]"
            @change="useHoursStore().setHour(hourValue)"
          >
            <el-option
              v-for="item in HOURS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <!-- <NotificationList color-icon="text-gray-500" :width="width" /> -->
          <span
            class="w-full font-sans text-xs font-bold uppercase rounded-lg static lg:hidden text-slate-300 p-2 text-center cursor-pointer transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            @click="logout()"
            >Cerrar Sesión</span
          >
          <BaseButton
            class="p-1 lg:flex items-center justify-center hidden mr-4"
            color=""
            @click="logout()"
          >
            <template #name>
              <IconLogout :size="25" />
              <p class="text-xs">Cerrar sesión</p>
            </template>
          </BaseButton>
        </nav>
      </div>
    </div>
  </header>
</template>
