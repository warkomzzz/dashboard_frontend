<script setup lang="ts">
import type { SVGProps } from '@tabler/icons-vue'
import sidenavItem from '~/components/iot/Sidebar/SideItem.vue'

interface Props {
  routes: {
    title: string
    to: string
    icon: SVGProps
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
      <component :is="route.icon" class="w-5 h-5" />
    </sidenav-item>
  </ul>
</template>

<style></style>
