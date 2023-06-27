<template>
  <div class="flex flex-col items-center justify-center h-[calc(100vh-154px)]">
    <img class="motion-safe:animate-bounce" src="https://res.cloudinary.com/dwnzoup02/image/upload/v1683226647/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png" width="200" height="200" alt="Ingelsa Logo"/>
    <h1 class="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#026688] to-[#f3c675] mb-4">Proximamente</h1>
    <h4 class="text-[#026688] dark:text-[#f3c675] text-center px-2">
      Estamos trabajando en esta sección, pronto estará disponible.
    </h4>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  title: 'Machine Learning',
  description: 'Pagina de Machine Learning',
  middleware: ['authentication', 'has-iot'],
})
</script>
