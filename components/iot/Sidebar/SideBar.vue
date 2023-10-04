<template>
  <aside
    class="bg-darkContent w-56 fixed inset-0 z-[9999] my-2 ml-4 h-[calc(100vh-16px)] rounded-xl transition-transform duration-300 xl:translate-x-0 border-slate-300 border-2 bg-[url('https://res.cloudinary.com/dwnzoup02/image/upload/v1683226647/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png')] bg-no-repeat bg-[length:300px] bg-[bottom_5rem_right_7rem]"
    :class="[
      style[mobilePosition],
      state.open ? 'translate-x-0' : '-translate-x-80',
    ]"
  >
    <div
      class="flex flex-col w-full h-full bg-[url('https://res.cloudinary.com/dwnzoup02/image/upload/v1683226647/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png')] bg-no-repeat bg-[length:300px] bg-[bottom_-10rem_left_5rem] rounded-br-xl"
    >
      <div class="relative flex justify-center pt-2 pr-3 pl-3 pb-4 z-40">
        <img
          :src="deviceSelected?.client.logoImageUrl"
          alt="Logo Cliente"
          class="rounded-xl"
        />
      </div>
      <div class="ml-3 mr-3 border-b-2"></div>
      <ul class="mt-5 block list-none">
        <sidenav-items />
      </ul>
      <div class="self-center absolute bottom-9">
        <el-switch
          v-model:model-value="theme"
          :active-icon="Moon"
          border-color="white"
          size="large"
          :inactive-icon="Sunny"
          inline-prompt
          style="--el-switch-on-color: #000; --el-switch-off-color: none"
        />
      </div>
      <span class="absolute bottom-0 right-11 mb-3 text-xs text-gray-100">
        INGELSA DATA I3 v2.1.0
      </span>
    </div>
  </aside>
</template>

<script setup>
import { Sunny, Moon } from '@element-plus/icons-vue';
import sidenavItems from '~/components/iot/Sidebar/SideItems.vue';
import { useDevice } from '@/composables/useDevice';

const props = defineProps({
  mobilePosition: {
    type: String,
    default: '',
  },
});

const { deviceSelected } = useDevice();
const { mobilePosition } = ref(props);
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
