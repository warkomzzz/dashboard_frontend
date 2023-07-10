<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'
import 'element-plus/theme-chalk/dark/css-vars.css'
import { useSocket } from '@/composables/useSocket'
import eventBus from '@/utils/eventBus'
import NavBar from '@/components/NavBar.vue'

const { socket } = useSocket()

useHead({
  titleTemplate: (productCategory) => {
    return productCategory
      ? `${productCategory} - Ingelsa Chile`
      : 'Ingelsa Chile'
  },
})

useGlobal()

onUnmounted(() => {
  eventBus.off('mqtt-send')
  socket.disconnect()
})
</script>

<template>
  <el-config-provider :locale="es">
    <div
      class="h-auto flex flex-col justify-between bg-white dark:bg-darkContent"
    >
      <NavBar />
      <slot />
      <footer class="from-blue-800 h-auto w-full">
        <hr class="mb-4 border-b-1 border-blueGray-200" />
        <h3 class="pb-4 text-[#64748b] dark:text-white text-center">
          Copyright © 2023 Ingelsa Chile 2023
        </h3>
      </footer>
    </div>
  </el-config-provider>
</template>
