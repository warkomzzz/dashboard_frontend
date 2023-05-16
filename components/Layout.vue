<template>
  <dashboard-provider>
    <div class="h-screen overflow-hidden relative bg-whiteContent dark:bg-darkContent dark:text-white z-0">
      <div class="flex items-start">
        <SideNavigation mobile-position="right" />
        <Sidenavbar />
        <div class="flex flex-col h-screen pl-0 w-full lg:w-99">
          <TopNavigation />
          <main
          class="h-screen overflow-auto pb-36 pt-4 px-2 md:pb-8 md:px-4 lg:px-6 lg:rounded-tl-3xl lg:ml-60"
          >
            <slot />
          </main>
        </div>
      </div>
    </div>
  </dashboard-provider>
</template>

<script>
import SideNavigation from '~/components/Sidebar/index.vue'
import TopNavigation from '~/components/Navbar/index.vue'
import DashboardProvider from '~/components/provider/Provider.vue'
import Sidenavbar from '~/components/Navbar/sidebar.vue'
export default {
  name: 'DashboardLayout',
  components: {
    SideNavigation,
    TopNavigation,
    DashboardProvider,
    Sidenavbar
  }
}
</script>
