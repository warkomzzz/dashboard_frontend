<template>
  <button
    :type="props.type"
    class="inline-block bg-transparent border border-solid rounded-lg px-3 py-2 text-xs min-h-fit uppercase font-semibold text-[#252E42] dark:text-white hover:bottom-0 hover:border-[#252E42] hover:text-white hover:bg-[#252E42] dark:hover:bg-white dark:hover:text-[#252E42] hover:shadow-lg transition duration-200 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#252E42] dark:focus:ring-white focus:ring-opacity-50 dark:focus:ring-opacity-50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#252E42]"
  >
    <slot name="name" />
  </button>
</template>

<script setup lang="ts">
import { ButtonHTMLAttributes } from 'nuxt/dist/app/compat/capi';

interface Props {
  type?: ButtonHTMLAttributes['type'];
  color?: string;
}
const props = defineProps<Props>();
</script>
