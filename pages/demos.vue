<script setup lang="ts">
import { IconArrowBack } from '@tabler/icons-vue'
import { BaseButton } from '~~/components/shared'

definePageMeta({
  middleware: ['authentication', 'demo'],
})

const DEMOS = [
  {
    name: 'Demo Telemetría',
    plantId: 'ef17024a-9ec0-4451-96cb-11331a2eadd2',
    img: '/v1700244184/assets_project/img_home_ingelsa/7_qyqmms.jpg',
    description: 'Medición de variables de proceso y control de equipos',
  },
  {
    name: 'Demo Barco',
    plantId: 'a06bc070-8063-46cf-b72e-0e92b07f221e',
    img: '/f_auto,q_auto/v1/assets_project/e9onnnwo3ugv8miiysdh',
    description: 'Prototipo de control de variables de proceso en un barco',
  },
  {
    name: 'Demo ERP',
    plantId: 'e2cdc665-3255-4e13-8f69-56d188458a8d',
    img: '/f_auto,q_auto/v1/assets_project/img_home_ingelsa/poylnlm4r5fexbucjkij',
    description: 'Prototipo de ERP para la gestión de activos',
    route: '/gestion-activos',
  },
]

const { user } = useAuth()

async function switchPlant(plantId: string) {
  const response = await $fetch(
    `${config.BASE_URL_API}/auth/supervisor/switch-plant`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
      body: {
        plantId,
      },
    },
  )

  if (response)
    window.location.href = '/'
}
</script>

<template>
  <div class="flex flex-col justify-between min-h-[calc(100vh-81px-61px)]">
    <div class="flex gap-2">
      <BaseButton
        class="my-4 py-1 px-3 flex items-center"
        @click="$router.back()"
      >
        <template #name>
          <IconArrowBack class="w-6 h-6" />
          <span class="ml-2">Volver</span>
        </template>
      </BaseButton>
    </div>
    <section
      class="grid md:grid-cols-2 lg:grid-cols-3 grid-rows-2 px-4 md:grid-rows-none gap-6 max-w-sm md:max-w-6xl mx-auto py-4"
    >
      <div v-for="(demo, index) in DEMOS" :key="demo.plantId" class="group flex">
        <div
          class="p-0 gap-2 transition group-hover:scale-95 cursor-pointer max-h-[500px] bg-white dark:bg-darkCard rounded-xl shadow-xl flex flex-col"
          @click="demo.name === 'Demo ERP' ? $router.push(demo.route!) : switchPlant(demo.plantId)"
        >
          <img
            :src="`https://res.cloudinary.com/dwnzoup02/image/upload/${demo.img}`"
            :alt="demo.name"
            :loading="index === 0 ? 'eager' : 'lazy'"
            class="object-cover object-top w-full h-full rounded-t-xl"
            height="366"
            width="488"
          >
          <article class="p-4 min-h-[100px]">
            <span class="font-bold text-lg text-grayColor dark:text-whiteContent">{{
              demo.name
            }}</span>
            <p class="text-sm text-grayColor dark:text-whiteContent">
              {{ demo.description }}
            </p>
          </article>
        </div>
      </div>
    </section>
    <div />
  </div>
</template>
