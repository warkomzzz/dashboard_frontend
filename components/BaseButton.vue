<template>
  <button
    :type="type"
    class="inline-block bg-gradient-to-tl font-bold text-center text-white uppercase align-middle transition-all rounded-lg cursor-pointer leading-normal text-xs ease-in tracking-tight-rem shadow-xs bg-150 bg-x-25 hover:-translate-y-px active:opacity-85 hover:shadow-md"
    :class="[
      color === 'blue'
        ? 'from-blue-700 to-cyan-500'
        : color === 'red'
        ? 'from-red-600 to-orange-600'
        : color === 'green'
        ? 'from-emerald-500 to-teal-400'
        : color === 'orange'
        ? 'from-orange-500 to-yellow-500'
        : color === 'yellow'
        ? 'from-yellow-500 to-lime-500'
        : color === 'gray'
        ? 'from-slate-600 to-slate-300'
        : 'from-blue-500 to-violet-500',
    ]"
  >
    <slot name="name" />
  </button>
</template>

<script setup>
const props = defineProps({
  type: {
    type: String,
    default: 'button',
  },
  color: {
    type: String,
    default: 'blue',
  },
})

const { type, color } = toRefs(props)
</script>
