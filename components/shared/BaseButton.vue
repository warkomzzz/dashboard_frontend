<script setup lang="ts">
import type { ButtonHTMLAttributes } from 'nuxt/dist/app/compat/capi';

interface Props {
  type?: ButtonHTMLAttributes['type'];
  color?:
    | 'blue'
    | 'red'
    | 'green'
    | 'gray'
    | 'yellow'
    | 'indigo'
    | 'pink'
    | 'purple'
    | 'cyan'
    | 'teal'
    | 'lime'
    | 'amber'
    | 'orange'
    | 'brown'
    | 'lightBlue'
    | 'emerald'
    | 'fuchsia'
    | 'lightGreen'
    | 'warmGray'
    | 'trueGray'
    | 'coolGray'
    | 'blueGray'
    | 'dark'
    | 'white'
    | 'black'
    | 'transparent'
    | 'current'
    | 'none'
    | 'inherit'
    | 'initial'
    | 'revert'
    | 'unset';
  disabled?: boolean;
}
const props = defineProps<Props>();
</script>

<template>
  <button
    :type="props.type"
    class="inline-block border border-solid rounded-[3px] px-3 py-2 text-xs min-h-fit uppercase font-semibold text-darkContent dark:text-white hover:bottom-0 hover:text-white hover:bg-darkContent dark:hover:bg-white dark:hover:text-darkContent hover:shadow-lg transition duration-200 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-darkContent dark:focus:ring-white focus:ring-opacity-50 dark:focus:ring-opacity-50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-darkContent"
    :class="[
      props.color === 'blue' &&
        'border-blue-500 bg-blue-500 text-white hover:bg-blue-400 dark:hover:bg-blue-400',
      props.color === 'red' && 'border-red-500 bg-red-500 text-white',
      props.color === 'green' && 'border-green-500 bg-green-500 text-white',
      props.color === 'gray' && 'border-gray-500 bg-gray-500 text-white',
      props.color === 'yellow' && 'border-yellow-500 bg-yellow-500 text-white',
      props.color === 'indigo' && 'border-indigo-500 bg-indigo-500 text-white',
      props.color === 'pink' && 'border-pink-500 bg-pink-500 text-white',
      props.color === 'purple' && 'border-purple-500 bg-purple-500 text-white',
      props.color === 'cyan' && 'border-cyan-500 bg-cyan-500 text-white',
      props.color === 'teal' && 'border-teal-500 bg-teal-500 text-white',
      props.color === 'lime' && 'border-lime-500 bg-lime-500 text-white',
      props.color === 'amber' && 'border-amber-500 bg-amber-500 text-white',
      props.color === 'orange' && 'border-orange-500 bg-orange-500 text-white',
      props.color === 'emerald' &&
        'border-emerald-500 bg-emerald-500 text-white',
      props.color === 'fuchsia' &&
        'border-fuchsia-500 bg-fuchsia-500 text-white',
      props.disabled && 'opacity-50 cursor-not-allowed hover:shadow-none',
    ]"
    :disabled="props.disabled"
  >
    <slot name="name" />
  </button>
</template>
