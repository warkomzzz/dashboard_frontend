<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs';
import 'element-plus/theme-chalk/dark/css-vars.css';
import { useGlobal } from '@/composables/useGlobal';
import { useSocket } from '@/composables/useSocket';
import NavBar from '@/components/NavBar.vue';

const { socket } = useSocket();

useHead({
  titleTemplate: (productCategory) => {
    return productCategory
      ? `${productCategory} - Ingelsa Chile`
      : 'Ingelsa Chile';
  },
});

useGlobal();

onUnmounted(() => {
  socket.disconnect();
});
</script>

<template>
  <el-config-provider :locale="es">
    <div
      class="h-auto flex flex-col justify-between bg-whiteContent dark:bg-darkContent"
    >
      <NavBar />
      <slot />
      <footer class="h-auto w-full">
        <hr
          class="mb-4 border-b-1 border-darkContent dark:border-whiteContent"
        />
        <h3 class="pb-4 text-primary dark:text-whiteContent text-center">
          Copyright © 2023 Ingelsa Chile.
        </h3>
      </footer>
    </div>
  </el-config-provider>
</template>
