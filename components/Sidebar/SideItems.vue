<template>
  <ul>
    <sidenav-item title="Dashboard" to="/">
      <IconDashboard />
    </sidenav-item>
    <sidenav-item title="Datos" to="/data">
      <IconDatabase />
    </sidenav-item>
    <sidenav-item
      v-if="authStore.user.userData.role === 'admin'"
      title="Dispositivos"
      to="/devices"
    >
      <IconCpu />
    </sidenav-item>
    <sidenav-item
      v-if="authStore.user.userData.role === 'admin'"
      title="Alarmas"
      to="/alarms"
    >
      <IconAlertTriangleFilled />
    </sidenav-item>
    <sidenav-item
      v-if="authStore.user.userData.role === 'admin'"
      title="Templates"
      to="/templates"
    >
      <IconFile />
    </sidenav-item>
    <sidenav-item
      v-if="authStore.user.userData.role === 'admin'"
      title="Clientes"
      to="/clients"
    >
      <IconUsers />
    </sidenav-item>
    <sidenav-item
      v-if="authStore.user.userData.role === 'admin'"
      title="Usuarios"
      to="/users"
    >
      <IconId />
    </sidenav-item>
  </ul>
</template>

<script setup>
import {
  IconDashboard,
  IconDatabase,
  IconCpu,
  IconAlertTriangleFilled,
  IconFile,
  IconUsers,
  IconId
} from '@tabler/icons-vue'
import sidenavItem from '~/components/Sidebar/Sideitem.vue'
import { useAuthStore } from '~~/store/auth'

const authStore = useAuthStore()
</script>

<style></style>
