<template>
  <ul>
    <sidenav-item title="Dashboard" to="/">
      <IconDashboard />
    </sidenav-item>
    <sidenav-item title="Datos" to="/data">
      <IconDatabase />
    </sidenav-item>
    <sidenav-item title="Contacto/Ticket" to="/contact">
      <IconMail />
    </sidenav-item>
    <sidenav-item title="Documentación" to="/doc">
      <IconFileSearch />
    </sidenav-item>
  </ul>
</template>

<script setup>
import {
  IconDashboard,
  IconDatabase,
  IconMail,
  IconFileSearch,
} from '@tabler/icons-vue'
import sidenavItem from '~/components/Sidebar/SideItem.vue'
</script>

<style></style>
