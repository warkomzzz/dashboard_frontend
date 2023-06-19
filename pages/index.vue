<script setup lang="ts">
import  { IconLogout } from '@tabler/icons-vue'
definePageMeta({
  title: 'Home',
  description: 'Home page',
  middleware: ['authentication'],
})
</script>

<template class="h-screen">
  <div class="h-screen flex flex-col justify-between">

    <header class="bg-[#041e42] h-auto p-2">
      <div class="flex justify-between items-center">
        <img
          src="@/static/img/logo_ingelsa_negro_Mesa_de_trabajo_1_copia_2_pgrppw.svg"
          alt="app-logo"
          class="w-48 rounded-md h-20"
        />
        <h3
          class="text-xl dark:text-white text-white font-extrabold text-center"
        >
          INGELSA DATA I3 V2.1
        </h3>
        <div class="flex items-center">
          <NotificationList color-icon="text-white"/>
          <BaseButton
            class="p-2 flex items-center justify-center"
            @click="logout()"
          >
            <template #name>
              <IconLogout size="25"/>
              <p class="text-xs">Cerrar sesión</p>
            </template>
          </BaseButton>
        </div>
      </div>

    </header>

    <main>
      <section class="flex flex-wrap justify-center gap-4">
        <CardContainer class="hover:bg-slate-200 cursor-pointer w-80">
          <template #main>
            <a href="" class="flex flex-col justify-center items-center">
              <img src="@/static/img/manual.svg" width="70" height="70" alt="Manual"/>
              <h4 class="text-slate-600 font-extrabold">Manuales</h4>
            </a>
          </template>
        </CardContainer>
        <CardContainer class="hover:bg-slate-200 cursor-pointer w-80">
          <template #main>
            <a href="" class="flex flex-col justify-center items-center">
              <img src="@/static/img/documentos.svg" width="70" height="70" alt="Manual"/>
              <h4 class="text-slate-600 font-extrabold">Documentos</h4>
            </a>
          </template>
        </CardContainer>
        <CardContainer class="hover:bg-slate-200 cursor-pointer w-80">
          <template #main>
            <a href="" class="flex flex-col justify-center items-center">
              <img src="@/static/img/planos.svg" width="70" height="70" alt="Manual"/>
              <h4 class="text-slate-600 font-extrabold">Planos</h4>
            </a>
          </template>
        </CardContainer>
        <CardContainer class="hover:bg-slate-200 cursor-pointer w-80">
          <template #main>
            <a href="" class="flex flex-col justify-center items-center">
              <img src="@/static/img/respaldo.svg" width="70" height="70" alt="Manual"/>
              <h4 class="text-slate-600 font-extrabold">Respaldo</h4>
            </a>
          </template>
        </CardContainer>
        <CardContainer class="hover:bg-slate-200 cursor-pointer w-80">
          <template #main>
            <a href="#" class="flex flex-col justify-center items-center">
              <img src="@/static/img/iot.svg" width="70" height="70" alt="Manual"/>
              <h4 class="text-slate-600 font-extrabold">IoT</h4>
            </a>
          </template>
        </CardContainer>
        <CardContainer class="hover:bg-slate-200 cursor-pointer w-80">
          <template #main>
            <a href="#" class="flex flex-col justify-center items-center">
              <img src="@/static/img/certification.svg" width="70" height="70" alt="Manual"/>
              <h4 class="text-slate-600 font-extrabold">Certificaciones</h4>
            </a>
          </template>
        </CardContainer>
        <CardContainer class="hover:bg-slate-200 cursor-pointer w-80">
          <template #main>
            <a href="/iot" class="flex flex-col justify-center items-center">
              <img src="@/static/img/contact.svg" width="70" height="70" alt="Manual"/>
              <h4 class="text-slate-600 font-extrabold">Contacto</h4>
            </a>
          </template>
        </CardContainer>
        <CardContainer class="hover:bg-slate-200 cursor-pointer w-80">
          <template #main>
            <a href="" class="flex flex-col justify-center items-center">
              <img src="@/static/img/machine-learning.svg" width="70" height="70" alt="Manual"/>
              <h4 class="text-slate-600 font-extrabold">Machine Learning</h4>
            </a>
          </template>
        </CardContainer>
      </section>
    </main>

    <footer class="from-blue-800 h-auto w-full">
      <hr class="mb-4 border-b-1 border-blueGray-200"/>
      <h3 class="pb-4 text-[#64748b] text-center">Copyright © 2023 Ingelsa Chile 2023</h3>
    </footer>
  </div>
</template>
