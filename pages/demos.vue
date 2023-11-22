<script setup lang="ts">
import { IconArrowBack } from '@tabler/icons-vue';
import BaseButton from '~~/components/shared/BaseButton.vue';
import CardContainer from '~~/components/shared/CardContainer.vue';
definePageMeta(
  {
    middleware: ['authentication', 'demo'],
  }
)

const DEMOS = [
  {
    name: 'Demo Telemetría',
    plantId: 'ef17024a-9ec0-4451-96cb-11331a2eadd2',
    img: 'https://res.cloudinary.com/dwnzoup02/image/upload/v1700497712/assets_project/ytqibt7utnl1obrci8jj.png',
  },
  {
    name: 'Demo Barco',
    plantId: 'a06bc070-8063-46cf-b72e-0e92b07f221e',
    img: 'https://res.cloudinary.com/dwnzoup02/image/upload/f_auto,q_auto/v1/assets_project/e9onnnwo3ugv8miiysdh',
  }
]

const router = useRouter();
const { user, validateJWT } = useAuth();

const switchPlant = async (plantId: string) => {
  const response = await $fetch(`${config.BASE_URL_API}/auth/supervisor/switch-plant`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${user.value.token}`
    },
    body: {
      plantId
    }
  });

  if (response) {
    await validateJWT();
    router.push('/');
  }
}
</script>

<template>
  <div class="min-h-[calc(100vh-154px)] h-auto pb-4 flex flex-col justify-between">
    <div class="flex gap-2">
      <BaseButton
        class="ml-4 my-4 py-1 px-3 flex items-center"
        color="blue"
        @click="$router.back()"
      >
        <template #name>
          <IconArrowBack class="w-6 h-6" />
          <span class="ml-2">Volver</span>
        </template>
      </BaseButton>
    </div>
    <section class="grid md:grid-cols-2 grid-rows-2 px-4 md:grid-rows-none gap-6 max-w-sm md:max-w-4xl mx-auto">
      <div v-for="demo in DEMOS" :key="demo.plantId" class="group flex">
        <CardContainer class="py-3 px-4 items-center justify-center gap-2 transition group-hover:scale-110 cursor-pointer max-h-[500px]" @click="switchPlant(demo.plantId)">
          <template #main>
            <span class="font-bold text-lg text-primary dark:text-whiteContent">{{ demo.name }}</span>
              <img :src="demo.img" alt="" class="flex-1">

          </template>
        </CardContainer>
      </div>
    </section>
    <div></div>
  </div>
</template>
