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

useHead({
  title: 'Ingelsa Chile - Plataforma Digital',
  link: [{ rel: 'canonical', href: 'https://i3.ingelsa-chile.cl'}],
  meta: [
    { name: 'description', content: 'Somos una empresa experta en proyectos de ingeniería eléctrica y sistemas automatizados, conformada por profesionales, ademas de contar con un departamento de IoT para la implementacion de telemetria a las demas empresa.' },
    { property: 'og:title', content: 'Ingelsa Chile - Plataforma Digital' },
    { property: 'og:description', content: 'Somos una empresa experta en proyectos de ingeniería eléctrica y sistemas automatizados, conformada por profesionales, ademas de contar con un departamento de IoT para la implementacion de telemetria a las demas empresa.' },
    { property: 'og:image', content: 'https://res.cloudinary.com/dwnzoup02/image/upload/v1683226647/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png' },
    { property: 'og:url', content: 'https://i3.ingelsa-chile.cl' },
    { property: 'og:type', content: 'website' }
    /* { property: 'twitter:card', content: 'summary_large_image' },
    { property: 'twitter:title', content: 'Ingelsa Chile - Plataforma Digital' },
    { property: 'twitter:description', content: 'Somos una empresa líder en control y automatización industrial, especializada en soluciones IoT y servicios de telemetría. Optimizamos operaciones, mejoramos la productividad y reducimos costos a través de tecnología personalizada y de última generación.' },
    { property: 'twitter:image', content: 'https://ingelsa.cl/ingelsa-logo.png' },
    { property: 'twitter:url', content: 'https://ingelsa.cl' },
    { property: 'twitter:type', content: 'website' } */
  ]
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
  <div>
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
  </div>
</template>
