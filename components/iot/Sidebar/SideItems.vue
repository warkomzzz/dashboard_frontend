<template>
  <ul>
    <sidenav-item
      v-for="route in props.routes"
      :key="route.title"
      :title="route.title"
      :to="route.to"
    >
      <component :is="route.icon" class="w-5 h-5" />
    </sidenav-item>
  </ul>
</template>

<script setup lang="ts">
import sidenavItem from '~/components/iot/Sidebar/SideItem.vue'

interface Props {
  routes: {
    title: string
    to: string
    icon: any
  }[]
}

const props = defineProps<Props>()
</script>

<style></style>
