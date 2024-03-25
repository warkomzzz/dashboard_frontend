<script setup>
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  to: {
    type: String,
    default: '',
  },
})
const { title, to } = toRefs(props)
</script>

<template>
  <li class="flex">
    <nuxt-link :to="to">
      <span
        class="relative mt-2 mx-5 mb-0 rounded-3xl flex items-center w-48 py-3 px-4 text-sm font-normal"
        :class="
          $route.path === to ? 'font-medium text-white' : 'text-slate-200'
        "
      >
        <div :class="$route.path === to ? 'bg-white text-darkCard rounded-md p-1 pb-0' : 'p-1 pb-0'">
          <slot />
        </div>
        <span class="font-light font-sans text-xs ml-4">
          {{ title }}
        </span>
      </span>
    </nuxt-link>
  </li>
</template>
