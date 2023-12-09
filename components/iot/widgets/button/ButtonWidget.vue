<script setup lang="ts">
import type { ButtonHTMLAttributes } from 'nuxt/dist/app/compat/capi'

interface Props {
  type?: ButtonHTMLAttributes['type']
  color?: string
}
const props = defineProps<Props>()
</script>

<template>
  <button
    :type="props.type"
    class="inline-block bg-gradient-to-tl font-bold text-center text-white uppercase align-middle transition-all rounded-lg cursor-pointer leading-normal text-xs ease-in tracking-tight-rem shadow-xs bg-150 bg-x-25 hover:-translate-y-px active:opacity-85 hover:shadow-md"
    :class="[
      props.color === 'blue'
        ? 'from-blue-700 to-cyan-500 active:from-blue-800 active:to-cyan-600'
        : color === 'red'
          ? 'from-red-600 to-orange-600 active:from-red-700 active:to-orange-700'
          : color === 'green'
            ? 'from-emerald-500 to-teal-400 active:from-emerald-600 active:to-teal-500'
            : color === 'orange'
              ? 'from-orange-500 to-yellow-500 active:from-orange-600 active:to-yellow-600'
              : color === 'yellow'
                ? 'from-yellow-500 to-lime-500 active:from-yellow-600 active:to-lime-600'
                : color === 'gray'
                  ? 'from-slate-600 to-slate-300'
                  : 'from-blue-500 to-violet-500',
    ]"
  >
    <slot name="name" />
  </button>
</template>
