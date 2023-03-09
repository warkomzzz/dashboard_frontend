<template>
  <div
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
    >
    <h1>Home - Pump</h1>
    <div class="flex justify-between">
      <font-awesome-icon icon="chart-line" size="2xl" class="text-gray-400" :class="[send ? 'text-pink-400' : 'text-gray-400' ]"/>
      <div class="relative inline-block h-4 w-8 cursor-pointer rounded-full">
        <input
        id="switch-component"
        type="checkbox"
        class="peer absolute h-4 w-8 cursor-pointer appearance-none rounded-full bg-blue-gray-100 transition-colors duration-300 checked:bg-pink-500 peer-checked:border-pink-500 peer-checked:before:bg-pink-500"
        @click="send = !send"
      />
      <label
        for="switch-component"
        class="before:content[''] absolute top-2/4 -left-1 h-5 w-5 -translate-y-2/4 cursor-pointer rounded-full border border-blue-gray-100 bg-white shadow-md transition-all duration-300 before:absolute before:top-2/4 before:left-2/4 before:block before:h-10 before:w-10 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity hover:before:opacity-10 peer-checked:translate-x-full peer-checked:border-pink-500 peer-checked:before:bg-pink-500"
      >
        <div
          class="top-2/4 left-2/4 inline-block -translate-x-2/4 -translate-y-2/4 rounded-full p-5"
          data-ripple-dark="true"
        ></div>
      </label>
      </div>
    </div>
  </div>

</template>

<script>
export default {
  data () {
    return {
      send: false
    }
  }
}
</script>
