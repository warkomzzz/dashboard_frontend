<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { usePermissionStore } from '../stores/permission'
import { useGlobal } from '@/composables/useGlobal'
import { useSocket } from '@/composables/useSocket'
import NavBar from '@/components/NavBar.vue'

const { socket } = useSocket()
const isOpen = ref(false)
useHead({
  titleTemplate: (productCategory) => {
    return productCategory
      ? `${productCategory} - Ingelsa Chile`
      : 'Ingelsa Chile'
  },
})

useGlobal()

const store = usePermissionStore()
const { permission } = storeToRefs(store)

onMounted(() => {
  document.documentElement.style.overflow = 'auto'
})

onUnmounted(() => {
  socket.disconnect()
})

watch(() => permission.value, (value) => {
  isOpen.value = !value
})
</script>

<template>
  <div
    class="h-auto flex flex-col justify-between bg-whiteContent dark:bg-darkContent"
  >
    <UModal v-model="isOpen" @update:model-value="store.setPermission(true)">
      <UCard class="dark:bg-darkCard">
        <div class="items-center">
          <div class="flex mb-2 gap-2 items-center">
            <UIcon name="fluent:chat-warning-16-filled" class="text-orange-500 w-8 h-8" />
            <h4 class="text-xl font-bold dark:text-whiteContent text-grayColor">
              No tienes permisos para acceder a esta página
            </h4>
          </div>
          <p class="text-left">
            Contacta con el administrador para que te asigne los permisos necesarios.
          </p>
        </div>
      </UCard>
    </UModal>
    <NavBar />
    <div class="min-h-[calc(100vh-(65px+57px))] h-auto px-4">
      <slot />
    </div>
    <footer class="h-auto w-full">
      <hr class="w-full h-px mx-0 mb-4 bg-transparent border-0 opacity-25 bg-gradient-to-r from-transparent via-black/40 to-transparent dark:bg-gradient-to-r dark:from-transparent dark:via-white dark:to-transparent">
      <h3 class="pb-4 dark:text-whiteContent text-grayColor text-center">
        Copyright © 2023 Ingelsa Chile.
      </h3>
    </footer>
  </div>
</template>
