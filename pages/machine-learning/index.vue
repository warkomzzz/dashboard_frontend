<script lang="ts" setup>
import { IconArrowBack } from '@tabler/icons-vue'
import BaseButton from '@/components/shared/BaseButton.vue'

definePageMeta({
  middleware: ['authentication', 'has-iot'],
})
</script>

<template>
  <div
    class="my-4 h-auto min-h-[calc(100vh-186px)] flex flex-col gap-10 justify-between items-center px-4"
  >
    <BaseButton class="flex items-center self-start" @click="$router.back()">
      <template #name>
        <IconArrowBack class="w-6 h-6" />
        <span class="ml-2">Volver</span>
      </template>
    </BaseButton>
    <div class="flex flex-col items-center justify-center">
      <NuxtImg
        class="motion-safe:animate-bounce"
        provider="cloudinary"
        src="/v1683226647/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png"
        loading="eager"
        width="150"
        height="150"
        alt="Ingelsa Logo"
      />
      <h1
        class="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#026688] to-[#f3c675] mb-4"
      >
        Proximamente
      </h1>
      <h4 class="text-[#026688] dark:text-[#f3c675] text-center px-2">
        Estamos trabajando en esta sección, pronto estará disponible.
      </h4>
    </div>
    <div />
  </div>
</template>
