<template>
  <ul>
    <sidenav-item title="Dashboard" to="/dashboard">
      <font-awesome-icon icon="fas fa-chart-line" class="text-lg w-9" />
    </sidenav-item>
    <sidenav-item title="Datos" to="/data">
      <font-awesome-icon icon="fas fa-table" class="text-lg w-9" />
    </sidenav-item>
    <sidenav-item title="Dispositivos" to="/devices">
      <font-awesome-icon icon="fas fa-microchip" class="text-lg w-9" />
    </sidenav-item>
    <sidenav-item title="Alarmas" to="/alarms">
      <font-awesome-icon
        icon="fa-solid fa-triangle-exclamation"
        class="text-lg w-9"
      />
    </sidenav-item>
    <sidenav-item title="Templates" to="/templates">
      <font-awesome-icon icon="fa-solid fa-file-alt" class="text-lg w-9" />
    </sidenav-item>
    <sidenav-item title="Clientes" to="/clients">
      <font-awesome-icon icon="fa-solid fa-user-group" class="text-lg w-9" />
    </sidenav-item>
    <sidenav-item title="Usuarios" to="/users">
      <font-awesome-icon icon="fa-solid fa-id-card" class="text-lg w-9" />
    </sidenav-item>
  </ul>
</template>

<script>
import sidenavItem from '~/components/Sidebar/Sideitem.vue'
export default {
  name: 'SidenavItems',
  components: {
    sidenavItem
  }
}
</script>

<style>
font-awesome-icon {
}
</style>
