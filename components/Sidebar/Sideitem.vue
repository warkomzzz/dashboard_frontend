<template>
  <li class="flex">
    <nuxt-link :to="to">
      <span
        class="mt-2 mx-5 mb-0 rounded-3xl flex items-center w-48 py-3 px-2 text-sm font-normal hover:opacity-75 transition duration-150"
        :class="
          $route.path === to ? 'font-medium text-white' : 'text-slate-200'
        "
      >
        <span>
          <font-awesome-icon
            v-if="$route.path === to"
            icon="fas fa-caret-right"
            class="absolute left-0 text-sm w-9"
          />
          <slot />
        </span>
        <span class="font-light font-sans text-xs tex">
          {{ title }}
        </span>
      </span>
    </nuxt-link>
  </li>
</template>

<script>
export default {
  name: 'SidenavItem',
  props: {
    to: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    }
  }
}
</script>
