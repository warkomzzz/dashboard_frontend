<template>
  <DashboardLayout>
    <slot />
  </DashboardLayout>
</template>

<script>
import DashboardLayout from '~/components/Layout.vue'
export default {
  components: {
    DashboardLayout
  }
}
</script>
