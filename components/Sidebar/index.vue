<template>
  <aside
    class="bg-gradient-to-t to-cyan-800 from-blue-800 w-56 fixed inset-0 z-50 mt-20 ml-4 h-[calc(100vh-90px)] rounded-xl transition-transform duration-300 lg:translate-x-0"
    :class="[
      style[mobilePosition],
      state.open ? 'translate-x-0' : '-translate-x-80',
    ]"
  >
    <div class="flex flex-col w-full">
      <div class="relative flex justify-center pt-2 pr-3 pl-3 pb-4 z-40">
        <img
          src="../../public/static/img/logo_ingelsa_negro_Mesa_de_trabajo_1_copia_2_pgrppw.svg"
          alt="app-logo"
          class="max-w-full rounded-md h-20"
        />
      </div>
      <div class="ml-3 mr-3 border-b-2"></div>
      <ul class="mt-5 block list-none">
        <sidenav-items />
      </ul>
    </div>
  </aside>
</template>

<script>
import sidenavItems from '~/components/Sidebar/SideItems.vue'
export default {
  name: 'SideNavigation',
  components: {
    sidenavItems
  },
  inject: ['state'],
  props: {
    mobilePosition: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      style: {
        left: 'left-0',
        right: 'right-0'
      }
    }
  }
}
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
