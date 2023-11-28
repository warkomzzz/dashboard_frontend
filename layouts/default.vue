<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs';
import 'element-plus/theme-chalk/dark/css-vars.css';
import { useGlobal } from '@/composables/useGlobal';
import { useSocket } from '@/composables/useSocket';
import NavBar from '@/components/NavBar.vue';
import DialogComponent from '@/components/shared/DialogComponent.vue';
import { usePermissionStore } from '../store/permission';
import { storeToRefs } from 'pinia';

const { socket } = useSocket();

useHead({
  titleTemplate: (productCategory) => {
    return productCategory
      ? `${productCategory} - Ingelsa Chile`
      : 'Ingelsa Chile';
  },
});

useGlobal();

const store = usePermissionStore()
const { permission } = storeToRefs(store)

onMounted(() => {
  document.documentElement.style.overflow = 'auto';
});

onUnmounted(() => {
  socket.disconnect();
});
</script>

<template>
  <el-config-provider :locale="es">
    <div
      class="h-auto flex flex-col justify-between bg-whiteContent dark:bg-darkContent"
    >
      <DialogComponent title="No tienes permisos para acceder a esta página." message="Contáctanos para obtener acceso" :is-open="!permission" @update:is-open="store.setPermission(true)"/>
      <NavBar />
      <div class="min-h-[calc(100vh-(81px+57px))] h-auto px-4">
        <slot />
      </div>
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
