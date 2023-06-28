<script setup lang="ts">
import 'element-plus/theme-chalk/dark/css-vars.css'
import ManualIcon from '@/components/assets/icons/ManualIcon.vue'
import DocumentIcon from '@/components/assets/icons/DocumentIcon.vue'
import PlansIcon from '@/components/assets/icons/PlansIcon.vue'
import RespaldoIcon from '@/components/assets/icons/RespaldoIcon.vue'
import IotIcon from '@/components/assets/icons/IotIcon.vue'
import CertificationIcon from '@/components/assets/icons/CertificationIcon.vue'
import ContactIcon from '@/components/assets/icons/ContactIcon.vue'
import MachineLearningIcon from '@/components/assets/icons/MachineLearning.vue'

definePageMeta({
  title: 'Home',
  description: 'Home page',
  middleware: ['authentication'],
})

useSeoMeta({
  title: 'Ingelsa Chile - Plataforma Digital',
  ogType: 'website',
  ogTitle: 'Ingelsa Chile - Plataforma Digital',
  description:
    'Somos una empresa líder en control y automatización industrial, especializada en soluciones IoT y servicios de telemetría. Optimizamos operaciones, mejoramos la productividad y reducimos costos a través de tecnología personalizada y de última generación.',
  ogDescription:
    'Somos una empresa líder en control y automatización industrial, especializada en soluciones IoT y servicios de telemetría. Optimizamos operaciones, mejoramos la productividad y reducimos costos a través de tecnología personalizada y de última generación.',
  twitterCard: 'summary_large_image',
})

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
]
</script>

<template>
  <main
    class="my-4 h-auto min-h-[calc(100vh-186px)] flex flex-col justify-center"
  >
    <section class="flex flex-wrap justify-center items-center gap-4">
      <CardContainer
        v-for="item in cardData"
        :key="item.title"
        class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-[328px] flex flex-col justify-center items-center"
        @click="$router.push(item.route)"
      >
        <template #main>
          <component :is="item.icon" class="w-20" />
          <h4 class="text-slate-600 dark:text-white font-extrabold">
            {{ item.title }}
          </h4>
        </template>
      </CardContainer>
    </section>
  </main>
</template>
