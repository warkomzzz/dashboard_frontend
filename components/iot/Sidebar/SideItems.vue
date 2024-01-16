<script setup lang="ts">
import sidenavItem from '~/components/iot/Sidebar/SideItem.vue'

interface Props {
  routes: {
    title: string
    to: string
    icon: string
  }[]
}

const props = defineProps<Props>()
</script>

<template>
  <ul>
    <sidenav-item
      v-for="route in props.routes"
      :key="route.title"
      :title="route.title"
      :to="route.to"
    >
      <UIcon :name="route.icon" class="w-5 h-5" />
    </sidenav-item>
  </ul>
</template>

<style></style>
