<script setup lang="ts">
import 'element-plus/theme-chalk/dark/css-vars.css';
import CardContainer from '@/components/shared/CardContainer.vue';
import { MENUS } from '~~/utils/constant';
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

const { user } = useAuth();
const menuHome = ref(MENUS);

const ValidateDemo = (item: string) => {
  // Only show Demos to user with id 64fe65bbb559f31fee861c72
  if (user.value.userData._id === '64fe65bbb559f31fee861c72') {
    menuHome.value = MENUS;
  } else {
    menuHome.value = MENUS.filter((menu) => menu.title !== item);
  }

};

onMounted(() => {
  ValidateDemo('Demos');
});
</script>

<template>
  <div>
    <main
      class="my-4 h-auto min-h-[calc(100vh-186px)] flex flex-col gap-10 justify-between items-center px-4"
    >
      <SearchComponent />
      <section class="flex flex-wrap justify-center items-center gap-4">
        <CardContainer
          v-for="item in menuHome"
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
