<template>
  <dashboard-provider>
    <div
      class="h-screen overflow-hidden relative bg-whiteContent dark:bg-darkContent z-0"
    >
      <div class="flex items-start">
        <SideNavigation mobile-position="right" :routes="ROUTES" />
        <div class="flex flex-col h-screen pl-0 w-full lg:w-99">
          <TopNavigation />
          <main
            class="h-screen overflow-auto py-2 px-2 md:pb-8 md:px-4 lg:px-6 lg:rounded-tl-3xl xl:ml-60"
          >
            <slot />
          </main>
        </div>
      </div>
    </div>
  </dashboard-provider>
</template>

<script setup lang="ts">
import SideNavigation from '~/components/iot/Sidebar/SideBar.vue';
import TopNavigation from '~/components/iot/Navbar/NavBar.vue';
import DashboardProvider from '~/components/iot/provider/Provider.vue';
import { IconDashboard } from '@tabler/icons-vue';
import { IconDatabase } from '@tabler/icons-vue';
import { IconHome } from '@tabler/icons-vue';
import { IconBrandTelegram } from '@tabler/icons-vue';

const ROUTES = [
  {
    title: 'Inicio',
    to: '/',
    icon: IconHome,
  },
  {
    title: 'Dashboard',
    to: '/iot',
    icon: IconDashboard,
  },
  {
    title: 'Reportes',
    to: '/iot/reportes',
    icon: IconDatabase,
  },
  {
    title: 'Contacto',
    to: '/contacto',
    icon: IconBrandTelegram,
  },
]

</script>
