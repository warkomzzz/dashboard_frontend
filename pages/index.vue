<script setup lang="ts">

definePageMeta({
  title: 'Home',
  description: 'Home page',
  middleware: ['authentication'],
})
</script>

<template class="h-screen">
  <main>
  <section class="flex flex-wrap justify-center gap-4">
    <CardContainer class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-80">
      <template #main>
        <a href="/manuales" class="flex flex-col justify-center items-center">
          <img src="@/static/img/manual.svg" width="70" height="70" alt="Manual"/>
          <h4 class="text-slate-600 dark:text-white font-extrabold">Manuales</h4>
        </a>
      </template>
    </CardContainer>
    <CardContainer class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-80">
      <template #main>
        <a href="/documentos" class="flex flex-col justify-center items-center">
          <img src="@/static/img/documentos.svg" width="70" height="70" alt="Manual"/>
          <h4 class="text-slate-600 dark:text-white font-extrabold">Documentos</h4>
        </a>
      </template>
    </CardContainer>
    <CardContainer class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-80">
      <template #main>
        <a href="planos" class="flex flex-col justify-center items-center">
          <img src="@/static/img/planos.svg" width="70" height="70" alt="Manual"/>
          <h4 class="text-slate-600 dark:text-white font-extrabold">Planos</h4>
        </a>
      </template>
    </CardContainer>
    <CardContainer class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-80">
      <template #main>
        <a href="respaldos" class="flex flex-col justify-center items-center">
          <img src="@/static/img/respaldo.svg" width="70" height="70" alt="Manual"/>
          <h4 class="text-slate-600 dark:text-white font-extrabold">Respaldo</h4>
        </a>
      </template>
    </CardContainer>
    <CardContainer class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-80">
      <template #main>
        <a href="/iot" class="flex flex-col justify-center items-center">
          <img src="@/static/img/iot.svg" width="70" height="70" alt="Manual"/>
          <h4 class="text-slate-600 dark:text-white font-extrabold">IoT</h4>
        </a>
      </template>
    </CardContainer>
    <CardContainer class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-80">
      <template #main>
        <a href="certificaciones" class="flex flex-col justify-center items-center">
          <img src="@/static/img/certification.svg" width="70" height="70" alt="Manual"/>
          <h4 class="text-slate-600 dark:text-white font-extrabold">Certificaciones</h4>
        </a>
      </template>
    </CardContainer>
    <CardContainer class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-80">
      <template #main>
        <a href="contacto" class="flex flex-col justify-center items-center">
          <img src="@/static/img/contact.svg" width="70" height="70" alt="Manual"/>
          <h4 class="text-slate-600 dark:text-white font-extrabold">Contacto</h4>
        </a>
      </template>
    </CardContainer>
    <CardContainer class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-80">
      <template #main>
        <a href="machine-learning" class="flex flex-col justify-center items-center">
          <img src="@/static/img/machine-learning.svg" width="70" height="70" alt="Manual"/>
          <h4 class="text-slate-600 dark:text-white font-extrabold">Machine Learning</h4>
        </a>
      </template>
    </CardContainer>
  </section>
</main>
</template>
