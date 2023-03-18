<template>
  <div>
    <label v-if="label" class="Input__label" :for="id"> {{ label }} </label>
    <input
      :id="id"
      v-model="modelValueComputed"
      :placeholder="placeholder"
      :type="inputType"
      :value="modelValue"
      class="focus:shadow-primary-outline text-sm leading-5.6 ease block w-full appearance-none rounded-lg border border-solid border-gray-300 bg-white bg-clip-padding px-3 font-normal text-gray-700 outline-none transition-all placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
      :class="padding"
      @input="updateValue($event.target.value)"
    />
    <p v-if="error" class="text-red-500 text-xs italic">{{ error }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  id: {
    type: String,
    default: 'String'
  },
  label: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    default: 'default'
  },
  placeholder: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  },
  inputType: {
    type: String,
    default: 'text'
  }
})
const { modelValue, id, label, size, placeholder, error, inputType } =
  toRefs(props)
let padding = ''
if (size.value === 'default' || !size.value) {
  padding = 'py-2'
} else if (size.value === 'small') {
  padding = 'py-1'
} else if (size.value === 'large') {
  padding = 'py-3'
}

const emit = defineEmits(['update:modelValue'])
const updateValue = (value) => {
  emit('update:modelValue', value)
}
</script>
