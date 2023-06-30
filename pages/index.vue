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

const { user } = useAuth()

definePageMeta({
  title: 'Plataforma Digital de Ingelsa',
  middleware: ['authentication'],
})

useHead({
  meta: [{ name: 'keywords', content: 'control y automatización, IoT, electronica, digital, ingelsa chile' }]
})

useSeoMeta({
  description: 'Plataforma Digital de Ingelsa',
  ogTitle: 'Ingelsa Chile - Plataforma Digital',
  ogType: 'website',
  ogLocale: 'es_CL',
  ogDescription:  'Somos una empresa experta en la implmentacion de sistemas de control y automatizacion industrial, con enfoque a la industria 4.0',
  ogImage: 'https://res.cloudinary.com/dwnzoup02/image/upload/v1683226647/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png'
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
    <SeoKit />
    <main
      class="my-4 h-auto min-h-[calc(100vh-186px)] flex flex-col gap-10 justify-center"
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
