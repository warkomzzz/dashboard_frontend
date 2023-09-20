<template>
  <ul>
    <a href="/">
      <sidenav-item title="Inicio">
        <IconHome />
      </sidenav-item>
    </a>
    <sidenav-item title="Dashboard" to="/iot">
      <IconDashboard />
    </sidenav-item>
    <sidenav-item title="Reportes" to="/iot/reportes">
      <IconDatabase />
    </sidenav-item>
    <sidenav-item title="Contacto/Ticket" to="/contacto">
      <IconBrandTelegram />
    </sidenav-item>
  </ul>
</template>

<script setup>
import {
  IconDashboard,
  IconDatabase,
  IconHome,
  IconBrandTelegram,
} from '@tabler/icons-vue';
import sidenavItem from '~/components/iot/Sidebar/SideItem.vue';
</script>

<style></style>
