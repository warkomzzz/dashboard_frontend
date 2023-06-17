<script setup lang="ts">
import  { IconLogout } from '@tabler/icons-vue'
definePageMeta({
  title: 'Home',
  description: 'Home page',
  middleware: ['authentication'],
})
</script>

<template class="h-screen">
  <div>

    <header class="bg-gradient-to-tl to-cyan-800 from-blue-800 h-auto p-4">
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

    <main class="min-h-[calc(100vh-264px)]">
      <section class="flex flex-wrap justify-center gap-4 my-10">
        <CardContainer class="flex flex-col hover:bg-slate-200 cursor-pointer w-80 justify-center items-center">
          <template #main>
            <img src="@/static/img/manual.svg" width="70" height="70" alt="Manual"/>
            <h4>Manuales</h4>
          </template>
        </CardContainer>
        <CardContainer class="flex flex-col hover:bg-slate-200 cursor-pointer w-80 justify-center items-center">
          <template #main>
            <img src="@/static/img/documentos.svg" width="70" height="70" alt="Manual"/>
            <h4>Documentos</h4>
          </template>
        </CardContainer>
        <CardContainer class="flex flex-col hover:bg-slate-200 cursor-pointer w-80 justify-center items-center">
          <template #main>
            <img src="@/static/img/planos.svg" width="70" height="70" alt="Manual"/>
            <h4>Planos</h4>
          </template>
        </CardContainer>
        <CardContainer class="flex flex-col hover:bg-slate-200 cursor-pointer w-80 justify-center items-center">
          <template #main>
            <img src="@/static/img/respaldo.svg" width="70" height="70" alt="Manual"/>
            <h4>Respaldo</h4>
          </template>
        </CardContainer>
        <CardContainer class="flex flex-col hover:bg-slate-200 cursor-pointer w-80 justify-center items-center" @click="$router.push('/iot')">
          <template #main>
            <img src="@/static/img/iot.svg" width="70" height="70" alt="Manual"/>
            <h4>IoT</h4>
          </template>
        </CardContainer>
        <CardContainer class="flex flex-col hover:bg-slate-200 cursor-pointer w-80 justify-center items-center">
          <template #main>
            <img src="@/static/img/certification.svg" width="70" height="70" alt="Manual"/>
            <h4>Certificaciones</h4>
          </template>
        </CardContainer>
        <CardContainer class="flex flex-col hover:bg-slate-200 cursor-pointer w-80 justify-center items-center">
          <template #main>
            <img src="@/static/img/contact.svg" width="70" height="70" alt="Manual"/>
            <h4>Contacto</h4>
          </template>
        </CardContainer>
        <CardContainer class="flex flex-col hover:bg-slate-200 cursor-pointer w-80 justify-center items-center">
          <template #main>
            <img src="@/static/img/machine-learning.svg" width="70" height="70" alt="Manual"/>
            <h4>Machine Learning</h4>
          </template>
        </CardContainer>
      </section>
    </main>

    <footer class="py-11 bg-gradient-to-tl to-cyan-800 from-blue-800 h-auto w-full">
      <h3 class="text-white text-center">Ingelsa Chile 2023</h3>
    </footer>
  </div>
</template>
