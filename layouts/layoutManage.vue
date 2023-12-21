<script setup lang="ts">
import { IconClipboardText, IconHome, IconLayoutKanban, IconPlus, IconReportAnalytics, IconSubtask } from '@tabler/icons-vue'
import DashboardProvider from '~/components/iot/provider/Provider.vue'
import NavbarComponent from '~~/components/management/NavbarComponent.vue'
import SideNavigation from '~/components/iot/Sidebar/SideBar.vue'

const ROUTES = [
  {
    title: 'Inicio',
    to: '/demos',
    icon: IconHome,
  },
  {
    title: 'Activos',
    to: '/gestion-activos',
    icon: IconReportAnalytics,
  },
  {
    title: 'Ordenes de Trabajo',
    to: '/OT',
    icon: IconClipboardText,
  },
  {
    title: 'Registrar Orden de Trabajo',
    to: '/OT/registrar',
    icon: IconPlus,
  },
  {
    title: 'Agregar Tareas',
    to: '/OT/agregar-tareas',
    icon: IconSubtask,
  },
  {
    title: 'Tablero',
    to: '/OT/tableros',
    icon: IconLayoutKanban,
  },
]

onMounted(() => {
  document.documentElement.style.overflow = 'auto'
})
</script>

<template>
  <DashboardProvider>
    <div
      class="h-screen overflow-hidden relative bg-whiteContent dark:bg-darkContent z-0"
    >
      <div class="flex items-start">
        <SideNavigation mobile-position="right" :routes="ROUTES" />
        <div class="flex flex-col h-screen pl-0 w-full lg:w-99">
          <NavbarComponent />
          <main
            class="h-screen overflow-auto py-2 px-2 md:pb-8 md:px-4 lg:px-6 lg:rounded-tl-3xl xl:ml-60"
          >
            <slot />
          </main>
        </div>
      </div>
    </div>
  </DashboardProvider>
</template>
