<script setup lang="ts">
import 'element-plus/theme-chalk/dark/css-vars.css'
import CardContainer from '@/components/shared/CardContainer.vue'
import { MENUS } from '~~/utils/constant'
import { useAuth } from '@/composables/useAuth';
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
    menuHome.value =
      menuHome.value.length > 0
        ? menuHome.value.filter((menu) => menu.title !== item)
        : MENUS.filter((menu) => menu.title !== item)
  }
}

onMounted(() => {
  ValidateDemo('Demos')
})


</script>

<template>
  <main
    class="flex flex-col gap-10 justify-between items-center p-4 min-h-[calc(100vh-(81px+65px))]"
  >
    <SearchComponent />
    <section class="flex flex-wrap justify-center items-center gap-4 max-w-8xl">
      <CardContainer
        v-for="item in menuHome"
        :key="item.title"
        class="hover:bg-[#D6DAE7] dark:hover:bg-[#242A39] cursor-pointer w-[300px] h-[110px] flex flex-col justify-center gap-2 py-5"
        @click="$router.push(item.route)"
      >
        <template #main>
          <div class="flex gap-2 items-center">
            <component :is="item.icon" class="w-10" />
            <h2 class="text-slate-600 dark:text-white font-extrabold">
              {{ item.title }}
            </h2>
          </div>
          <p class="text-sm text-darkCard dark:text-whiteContent">
            {{ item.description }}
          </p>
        </template>
      </CardContainer>
    </section>
    <div></div>
  </main>
</template>

