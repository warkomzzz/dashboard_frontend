<template>
  <li class="flex">
    <nuxt-link :to="to">
      <span
        class="mt-2 mx-5 mb-0 rounded-3xl flex items-center w-48 py-3 px-4 text-sm font-normal hover:opacity-75 transition duration-150"
        :class="
          $route.path === to ? 'font-medium text-white' : 'text-slate-200'
        "
      >
        <span>
          <IconPointFilled
            v-if="$route.path === to"
            class="absolute left-3 w-4"
          />
          <slot />
        </span>
        <span class="font-light font-sans text-xs ml-4">
          {{ title }}
        </span>
      </span>
    </nuxt-link>
  </li>
</template>

<script setup>
import { IconPointFilled } from '@tabler/icons-vue';
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  to: {
    type: String,
    default: '',
  },
});
const { title, to } = toRefs(props);
</script>
