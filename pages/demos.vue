<script setup lang="ts">
import { IconArrowBack } from '@tabler/icons-vue'
import { BaseButton, CardContainer } from '~~/components/shared'
definePageMeta({
  middleware: ['authentication', 'demo'],
})

const DEMOS = [
  {
    name: 'Demo Telemetría',
    plantId: 'ef17024a-9ec0-4451-96cb-11331a2eadd2',
    img: 'https://res.cloudinary.com/dwnzoup02/image/upload/v1700244184/assets_project/img_home_ingelsa/7_qyqmms.jpg',
  },
  {
    name: 'Demo Barco',
    plantId: 'a06bc070-8063-46cf-b72e-0e92b07f221e',
    img: 'https://res.cloudinary.com/dwnzoup02/image/upload/f_auto,q_auto/v1/assets_project/e9onnnwo3ugv8miiysdh',
  },
]

const router = useRouter()
const { user, validateJWT } = useAuth()

const switchPlant = async (plantId: string) => {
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

  if (response) {
    await validateJWT()
    router.push('/')
  }
}
</script>

<template>
  <div class="flex flex-col justify-between">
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
      class="grid md:grid-cols-2 grid-rows-2 px-4 md:grid-rows-none gap-6 max-w-sm md:max-w-4xl mx-auto"
    >
      <div v-for="demo in DEMOS" :key="demo.plantId" class="group flex">
        <CardContainer
          class="py-3 px-4 items-center justify-center gap-2 transition group-hover:scale-110 cursor-pointer max-h-[500px]"
          @click="switchPlant(demo.plantId)"
        >
          <template #main>
            <span
              class="font-bold text-lg text-primary dark:text-whiteContent"
              >{{ demo.name }}</span
            >
            <img :src="demo.img" alt="" class="flex-1" />
          </template>
        </CardContainer>
      </div>
    </section>
    <div></div>
  </div>
</template>
