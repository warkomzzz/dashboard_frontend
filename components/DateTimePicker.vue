<template>
  <div class="flex flex-col">
    <label for="date" class="mb-2">Date and Time:</label>
    <input
      id="date"
      v-model="dateTime"
      type="datetime-local"
      class="w-full p-2 border border-gray-300 rounded-md focus:border-blue-300 focus:outline-none"
      @input="emitDateTime"
    />
  </div>
</template>

<script setup>

const dateTime = ref('')
defineEmits(['update:modelValue'])
const emitDateTime = () => {
  emit('update:modelValue', this.dateTime)
}

</script>
