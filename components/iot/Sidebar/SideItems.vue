<template>
  <ul>
    <sidenav-item title="Dashboard" to="/iot">
      <IconDashboard />
    </sidenav-item>
    <sidenav-item title="Datos" to="/iot/data">
      <IconDatabase />
    </sidenav-item>
    <sidenav-item title="Contacto/Ticket" to="/iot/contact">
      <IconMail />
    </sidenav-item>
  </ul>
</template>

<script setup>
import {
  IconDashboard,
  IconDatabase,
  IconMail,
} from '@tabler/icons-vue'
import sidenavItem from '~/components/iot/Sidebar/SideItem.vue'
</script>

<style></style>
