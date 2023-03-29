<template>
  <DashboardLayout>
    <slot />
  </DashboardLayout>
</template>

<script setup>
import DashboardLayout from '~/components/Layout.vue'
import useGlobalStateStore from '@/store/globalState'

const globalState = useGlobalStateStore()
await globalState.init()

</script>
