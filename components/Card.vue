<template>
  <section
    class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
  >
    <div class="mb-4">
      <h1 class="text-md text-gray-700 uppercase">{{ title }}</h1>
    </div>
    <slot name="main"></slot>
  </section>
</template>

<script>
export default {
  name: 'Card',
  props: {
    title: {
      type: String,
      default: ''
    }
  }
}
</script>
