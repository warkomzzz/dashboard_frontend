<script setup lang="ts">
import { IconEye, IconEyeOff } from '@tabler/icons-vue'

interface Props {
  type: string
  id: string
  placeholder: string
  required: boolean
  modelValue: any
  label?: string
  formType: 'input' | 'select' | 'textarea'
  icon?: any
  disabled?: boolean
  login?: boolean
}

interface Emits {
  (event: 'update:modelValue', value: string): boolean
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const showPassword = ref(false)
</script>

<template>
  <div>
    <label
      v-if="props.label"
      :for="props.id"
      class="block mb-1 text-sm font-medium text-primary dark:text-white"
    >{{ props.label }}</label>
    <div :class="props.icon ? 'relative' : 'flex items-center'">
      <span v-if="props.icon" class="absolute left-3 top-2">
        <component :is="props.icon" class="w-6 h-6 text-gray-400" />
      </span>
      <input
        v-if="props.formType === 'input'"
        :id="props.id"
        :type="props.type === 'password' && props.formType === 'input' ? (showPassword ? 'text' : 'password') : props.type"
        class="outline-l-none disabled:opacity-75 bg-gray-50 shadow-md text-gray-900 block focus:border-[1px] focus:border-none focus:ring-blue-500 rounded-md border border-gray-300 min-w-0 w-full text-sm p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 z-none"
        :class="[props.icon ? 'pl-10' : '', props.type === 'password' ? 'rounded-r-none' : '']"
        :placeholder="props.placeholder"
        :required="props.required"
        :value="props.modelValue"
        :disabled="props.disabled"
        @input="
          emit('update:modelValue', ($event.target as HTMLInputElement).value)
        "
      >
      <span v-if="props.type === 'password' && props.formType === 'input'" class="p-2 shadow-md bg-gray-50 dark:bg-gray-700 border border-l-0 rounded-md rounded-l-none border-gray-300 dark:border-gray-600">
        <IconEyeOff
          v-if="showPassword"
          class="w-6 h-6 cursor-pointer text-gray-400 "
          @click="showPassword = !showPassword"
        />
        <IconEye
          v-if="!showPassword"
          class="w-6 h-6 cursor-pointer text-gray-400"
          @click="showPassword = !showPassword"
        />
      </span>
    </div>
    <textarea
      v-if="props.formType === 'textarea'"
      :id="props.id"
      :required="props.required"
      :value="props.modelValue"
      rows="4"
      class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-md border-[1px] border-gray-300 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      :placeholder="props.placeholder"
      @input="
        $emit('update:modelValue', ($event.target as HTMLInputElement).value)
      "
    />
  </div>
</template>
