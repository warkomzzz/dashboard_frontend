<script setup lang="ts">
import 'element-plus/theme-chalk/dark/css-vars.css'
import CardContainer from '@/components/shared/CardContainer.vue'
import { MENUS } from '~~/utils/constant'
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
const menuHome = ref(MENUS)

const ValidateDemo = (item: string) => {
  if (user.value.userData._id === '64905f6e4886ea889deeab15') {
    menuHome.value = MENUS
  } else {
    menuHome.value = menuHome.value.length > 0 ? menuHome.value.filter((menu) => menu.title !== item) : MENUS.filter((menu) => menu.title !== item)
  }
}

onMounted(() => {
  ValidateDemo('Demos')
  ValidateDemo('Presentación')
})
</script>

<template>
  <main class="flex flex-col gap-10 justify-between items-center p-4 min-h-[calc(100vh-(81px+57px))]">
    <SearchComponent />
    <section class="flex flex-wrap justify-center items-center gap-4">
      <CardContainer
        v-for="item in menuHome"
        :key="item.title"
        class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer max-w-[328px] min-w-[300px] flex flex-col justify-center items-center gap-2 py-5"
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
</template>
