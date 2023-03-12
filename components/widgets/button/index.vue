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
      <button
        class="rounded-lg bg-gradient-to-tr from-pink-600 to-pink-400 py-2 px-4 font-sans text-xs font-bold uppercase text-white shadow-md shadow-pink-500/20 transition-all hover:shadow-lg hover:shadow-pink-500/40 active:opacity-[0.85] disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none lg:inline-block"
        @click="sendData()"
      >
        OFF
      </button>
    </div>
  </div>
</template>

<script>
export default {
  data () {
    return {
      send: false
    }
  },
  methods: {
    sendData () {
      this.send = true
      setTimeout(() => {
        this.send = false
      }, 500)
    }
  }
}
</script>
