<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div
    class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
  >
    <h1>Home - Pump</h1>
    <div class="flex justify-between">
      <font-awesome-icon
        icon="chart-line"
        size="2xl"
        class="text-gray-400"
        :class="[send ? 'text-pink-400' : 'text-gray-400']"
      />
      <baseswitch @switch="toggle()" />
    </div>
  </div>
</template>

<script>
import baseswitch from '~~/components/baseswitch.vue'
export default {
  components: {
    baseswitch
  },
  data () {
    return {
      send: false
    }
  },
  methods: {
    toggle () {
      this.send = !this.send
    }
  }
}
</script>
