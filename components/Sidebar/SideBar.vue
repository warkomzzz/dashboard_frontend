<template>
  <aside
    class="bg-gradient-to-t to-cyan-800 from-blue-800 w-56 fixed inset-0 z-[9999] mt-20 ml-4 h-[calc(100vh-90px)] rounded-xl transition-transform duration-300 lg:translate-x-0"
    :class="[
      style[mobilePosition],
      state.open ? 'translate-x-0' : '-translate-x-80',
    ]"
  >
    <div class="flex flex-col w-full">
      <div class="relative flex justify-center pt-2 pr-3 pl-3 pb-4 z-40">
        <img
          src="../../static/img/logo_ingelsa_negro_Mesa_de_trabajo_1_copia_2_pgrppw.svg"
          alt="app-logo"
          class="w-48 rounded-md h-20"
        />
      </div>
      <div class="ml-3 mr-3 border-b-2"></div>
      <ul class="mt-5 block list-none">
        <sidenav-items />
      </ul>
      <div class="self-center absolute bottom-3">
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
    </div>
  </aside>
</template>

<script setup>
import { Sunny, Moon } from '@element-plus/icons-vue'
import sidenavItems from '~/components/Sidebar/SideItems.vue'

const props = defineProps({
  mobilePosition: {
    type: String,
    default: '',
  },
})
const { mobilePosition } = ref(props)
const state = inject('state')
const style = {
  left: 'left-0',
  right: 'right-0',
}
const theme = useDark()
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
