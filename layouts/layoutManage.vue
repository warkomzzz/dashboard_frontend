<script setup lang="ts">
import DashboardProvider from '~/components/iot/provider/Provider.vue'
import NavbarComponent from '~~/components/management/NavbarComponent.vue'
import SideNavigation from '~/components/iot/Sidebar/SideBar.vue'

const ROUTES = [
  {
    title: 'Inicio',
    to: '/',
    icon: 'i-heroicons-solid-home',
  },
  {
    title: 'Activos',
    to: '/gestion-activos',
    icon: 'i-heroicons-solid-cube',
  },
  {
    title: 'Ordenes de Trabajo',
    to: '/OT',
    icon: 'i-heroicons-solid-clipboard-list',
  },
  {
    title: 'Registrar Orden de Trabajo',
    to: '/OT/registrar',
    icon: 'i-heroicons-document-plus-solid',
  },
  {
    title: 'Agregar Tareas',
    to: '/OT/agregar-tareas',
    icon: 'i-fluent-task-list-square-add-20-filled',
  },
  {
    title: 'Tablero',
    to: '/OT/tableros',
    icon: 'i-fluent-grid-kanban-16-filled',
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
