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
        class="relative mt-2 mx-5 mb-0 rounded-3xl flex items-center w-48 py-3 px-4 text-sm font-normal hover:opacity-75 transition duration-150"
        :class="
          $route.path === to ? 'font-medium text-white' : 'text-slate-200'
        "
      >
        <span>
          <UIcon
            v-if="$route.path === to"
            name="material-symbols:circle"
            class="absolute left-0 top-4 w-2"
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
