<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'

</script>

<template>
  <el-config-provider :locale="es">
    <div class="bg-whiteContent">
      <slot/>
    </div>
  </el-config-provider>
</template>
