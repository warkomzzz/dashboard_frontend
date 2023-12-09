<script setup lang="ts">
import { IconMenu2, IconLogout } from '@tabler/icons-vue';
import { useDevice } from '@/composables/useDevice';
import { useHoursStore } from '@/stores/hours';
import BaseButton from '@/components/shared/BaseButton.vue';
import NotificationList from '@/components/shared/notification/NotificationList.vue';
import SelectComponent from '~~/components/shared/SelectComponent.vue';
import { HOURS } from '@/utils/constant';
import MenuIcon from '@/components/assets/icons/MenuIcon.vue';
import DialogComponent from '@/components/shared/DialogComponent.vue';

const { deviceSelected, screens, getSelectedScreen, screenName } = useDevice();

const menu = ref(false);

const width = ref(window.innerWidth);
const height = ref(window.innerHeight);
const state = inject<any>('state');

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

const isLogout = ref<boolean>(false);

const logout = () => {

    localStorage.clear();
    window.location.href = '/';
};

const toggle = inject<any>('toggle');
</script>

<template>
  <header class="h-12 flex justify-end relative w-full z-[9999]">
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
      <button
        class="middle none center flex justify-center rounded-lg p-1 ml-2 font-sans text-xs font-bold uppercase dark:text-whiteContent text-darkCard transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none xl:hidden"
        :class="state.open ? 'translate-x-60' : 'translate-x-0'"
        data-ripple-dark="true"
        data-popover-target="notifications-menu"
        @click="toggle"
      >
        <IconMenu2 />
      </button>
      <input
        id="menu"
        v-model="menu"
        hidden
        type="checkbox"
        class="hidden peer"
      />
      <label
        for="menu"
        class="relative z-50 lg:hidden peer-checked:[&>div>.first]:hidden peer-checked:[&>div>.last]:block [&>div>.first]:stroke-darkCard dark:[&>div>.first]:stroke-whiteContent"
      >
        <MenuIcon class="p-3" />
      </label>
      <h1
        class="font-bold text-center hidden lg:inline-block flex-1 text-primary dark:text-whiteContent text-lg"
      >
        {{ deviceSelected?.client?.plants[0].name.toUpperCase() }}
      </h1>
      <nav
        class="absolute top-0 left-0 right-0 z-40 min-h-screen py-24 hidden flex-col items-center peer-checked:flex peer-checked:overflow-y-hidden lg:flex lg:flex-row gap-2 lg:static lg:bg-inherit lg:py-0 lg:min-h-0 bg-slate-800/50 backdrop-blur-lg lg:backdrop-blur-0"
      >
        <h1
          class="font-bold text-center lg:hidden inline-block text-whiteContent/70 text-lg"
        >
          {{ deviceSelected?.client?.plants[0].name.toUpperCase() }}
        </h1>
        <SelectComponent
        v-if=" screens && screens.length > 1 && $route.fullPath === '/iot'"
          :options="screens ?? []"
          v-model="screenName"
          name="name"
          prop="name"
          size="sm"
          placeholder="Seleccione Pantalla"
          class="xl:w-[400px]"
          @update:model-value="getSelectedScreen(screenName!)"
        />
        <SelectComponent
          v-if="$route.fullPath === '/iot'"
          v-model="hourValue"
          name="label"
          :options="HOURS"
          placeholder="Seleccione Horas"
          prop="value"
          class="w-[150px]"
          size="sm"
          @update:model-value="useHoursStore().setHour(hourValue)"

        />
        <NotificationList
          color-icon="dark:text-whiteContent text-darkContent"
          :width="width"
        />
        <span
          class="font-sans text-xs font-bold uppercase rounded-lg static lg:hidden text-whiteContent/70 p-2 text-center cursor-pointer transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          @click="isLogout = true"
          >Cerrar Sesión</span
        >
        <BaseButton
          class="p-1 py-[11px] lg:flex items-center justify-center hidden mr-4"
          @click="isLogout = true"
        >
          <template #name>
            <IconLogout :size="15" />
            <p class="text-xs truncate ml-2">Cerrar sesión</p>
          </template>
        </BaseButton>
      </nav>
    </div>
  </header>
</template>
~/stores/hours
