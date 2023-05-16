<template>
  <aside
class="bg-gradient-to-t to-cyan-800 from-blue-800 w-56 fixed right-[1px] inset-0 z-50 mt-20 ml-2 h-[calc(100vh-90px)] rounded-xl transition-transform duration-300 lg:translate-x-0"
  :class="[state.show ? 'flex' : 'hidden']"
  >
  </aside>
</template>

<script setup>
const state = inject('state')
console.log(state)
</script>
