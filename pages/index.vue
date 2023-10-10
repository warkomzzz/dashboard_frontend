<script setup lang="ts">
import 'element-plus/theme-chalk/dark/css-vars.css';
import CardContainer from '@/components/shared/CardContainer.vue';
import {
  ManualIcon,
  CertificationIcon,
  PlansIcon,
  RespaldoIcon,
  MachineLearningIcon,
  DocumentIcon,
  IotIcon,
  ContactIcon,
} from '@/components/assets/icons';
definePageMeta({
  middleware: ['authentication'],
});

useHead({
  title: 'Plataforma Digital',
  meta: [
    {
      name: 'keywords',
      content:
        'control y automatización, IoT, electronica, digital, ingelsa chile',
    },
  ],
});

const cardData = [
  {
    title: 'Manuales',
    icon: ManualIcon,
    route: '/manuales',
  },
  {
    title: 'Documentos',
    icon: DocumentIcon,
    route: '/documentos',
  },
  {
    title: 'Planos',
    icon: PlansIcon,
    route: '/planos',
  },
  {
    title: 'Respaldo',
    icon: RespaldoIcon,
    route: '/respaldos',
  },
  {
    title: 'IoT',
    icon: IotIcon,
    route: '/iot',
  },
  {
    title: 'Certificaciones',
    icon: CertificationIcon,
    route: '/certificaciones',
  },
  {
    title: 'Contacto',
    icon: ContactIcon,
    route: '/contacto',
  },
  {
    title: 'Machine Learning',
    icon: MachineLearningIcon,
    route: '/machine-learning',
  },
];
</script>

<template>
  <div>
    <main
      class="my-4 h-auto min-h-[calc(100vh-186px)] flex flex-col gap-10 justify-between items-center px-4"
    >
      <SearchComponent />
      <section class="flex flex-wrap justify-center items-center gap-4">
        <CardContainer
          v-for="item in cardData"
          :key="item.title"
          class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-[328px] flex flex-col justify-center items-center gap-2 py-5"
          @click="$router.push(item.route)"
        >
          <template #main>
            <component :is="item.icon" class="w-14" />
            <h2 class="text-slate-600 dark:text-white font-extrabold">
              {{ item.title }}
            </h2>
          </template>
        </CardContainer>
      </section>
      <div></div>
    </main>
  </div>
</template>
