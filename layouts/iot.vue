<template>
  <el-config-provider :locale="es">
    <DashboardLayout>
      <slot />
    </DashboardLayout>
  </el-config-provider>
</template>

<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'
import DashboardLayout from '~/components/iot/Layout.vue'

</script>
