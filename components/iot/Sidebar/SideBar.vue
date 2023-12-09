<template>
  <aside
    class="bg-darkCard w-56 fixed inset-0 z-[9999] my-2 ml-4 h-[calc(100vh-16px)] rounded-xl transition-transform duration-300 xl:translate-x-0 bg-[url('@/components/assets/img/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.svg')] bg-no-repeat bg-[length:300px] bg-[bottom_5rem_right_7rem]"
    :class="[
      style[props.mobilePosition],
      state.open ? 'translate-x-0' : '-translate-x-80',
    ]"
  >
    <div
      class="flex flex-col w-full h-full bg-[url('@/components/assets/img/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.svg')] bg-no-repeat bg-[length:300px] bg-[bottom_-10rem_left_5rem] rounded-br-xl"
    >
      <div class="relative flex justify-center p-6 items-center h-[6rem]">
        <NuxtImg
          :src="deviceSelected?.client.logoImageUrl ? deviceSelected?.client.logoImageUrl : '@/components/assets/img/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.svg'"
          loading="lazy"
          alt="Logo Cliente"
          class="rounded-xl w-full"
        />
      </div>
      <hr class="w-full h-px mx-0 bg-transparent border-0 opacity-25 bg-gradient-to-r from-transparent via-white to-transparent"/>
      <ul class="mt-5 block list-none">
        <sidenav-items :routes="props.routes" />
      </ul>
      <div class="self-center absolute bottom-9">
        <SwitchComponent v-model="theme" :dark-mode="true" @update:model-value="!theme" :icon-on="IconMoonFilled" :icon-off="IconSunFilled"/>
      </div>
      <span
        class="absolute bottom-0 right-11 mb-3 text-xs text-whiteContent/70"
      >
        INGELSA DATA I3 v2.1.0
      </span>
    </div>
  </aside>
</template>

<script setup lang="ts">
import sidenavItems from '~/components/iot/Sidebar/SideItems.vue';
import { useDevice } from '@/composables/useDevice';
import SwitchComponent from '@/components/shared/SwitchComponent.vue';
import { IconMoonFilled, IconSunFilled } from '@tabler/icons-vue';

interface Props {
  mobilePosition: string;
  routes: {
    title: string;
    to: string;
  }[];
}

const props = defineProps<Props>();

const { deviceSelected } = useDevice();
const state = inject('state');
const style = {
  left: 'left-0',
  right: 'right-0',
};
const theme = useDark();

</script>

<style scoped>
.scrollbar::-webkit-scrollbar {
  width: 0;
  background: transparent; /* make scrollbar transparent */
}
.scrollbar {
  -ms-overflow-style: none; /* make scrollbar transparent on Firefox, IE and Edge*/
  scrollbar-width: none;
}
</style>
