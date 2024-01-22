<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue'
import { MENUS } from '~~/utils/constant'
import { useAuth } from '@/composables/useAuth'

definePageMeta({
  middleware: ['authentication'],
})

useHead({
  title: 'Plataforma Digital',
  meta: [
    {
      name: 'keywords',
      content:
        'control y automatización, IoT, electronica, digital, ingelsa chile',
    },
  ],
})

const { user } = useAuth()
const router = useRouter()
const menuHome = shallowRef(MENUS)

function ValidateDemo(item: string) {
  if (user.value.userData._id === '64905f6e4886ea889deeab15') {
    menuHome.value = MENUS
  }
  else {
    menuHome.value
      = menuHome.value.length > 0
        ? menuHome.value.filter(menu => menu.title !== item)
        : MENUS.filter(menu => menu.title !== item)
  }
}

function pushLocation(item: any) {
  if (item.route === '/iot')
    window.location.href = `http://localhost:3000${item.route}`
  else
    router.push(item.route)
}
onMounted(() => {
  ValidateDemo('Demos')
})
</script>

<template>
  <main
    class="flex flex-col gap-10 justify-center items-center py-4 min-h-[calc(100vh-(58px+65px))]"
  >
    <section class="flex flex-wrap justify-center items-center gap-4 md:max-w-2xl lg:max-w-7xl">
      <UContainer
        v-for="item in menuHome"
        :key="item.title"
        class="bg-white dark:bg-darkCard shadow-md rounded-md transition hover:scale-105 px-4 cursor-pointer w-[300px] h-[110px] flex flex-col justify-center gap-2 py-5"
        @click="pushLocation(item)"
      >
        <div class="flex flex-col gap-2 items-center">
          <component :is="item.icon" class="w-10" />
          <h2 class="text-slate-600 dark:text-white font-extrabold">
            {{ item.title }}
          </h2>
        </div>
      </UContainer>
    </section>
  </main>
</template>
