<template>
  <ul>
    <sidenav-item title="Dashboard" to="/">
      <IconDashboard />
    </sidenav-item>
    <sidenav-item title="Datos" to="/data">
      <IconDatabase />
    </sidenav-item>
  </ul>
</template>

<script setup>
import {
  IconDashboard,
  IconDatabase
} from '@tabler/icons-vue'
import sidenavItem from '~/components/Sidebar/Sideitem.vue'
import { useAuthStore } from '~~/store/auth'

const authStore = useAuthStore()
</script>

<style></style>
