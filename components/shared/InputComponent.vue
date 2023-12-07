<script setup lang="ts">
import { IconEyeOff, IconEye } from '@tabler/icons-vue';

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
      >{{ props.label }}</label
    >
    <div :class="props.icon ? 'relative' : ''">
      <span v-if="props.icon" class="absolute left-3 top-2">
        <component :is="props.icon" class="w-6 h-6 text-gray-400" />
      </span>
      <input
        v-if="props.formType === 'input'"
        :type="props.type === 'password' && props.formType === 'input' ? (showPassword ? 'text' : 'password') : props.type"
        :id="props.id"
        class="outline-l-none disabled:opacity-75 bg-gray-50 shadow-md text-gray-900 block focus:border-[1px] focus:border-blue-500 focus:ring-blue-500 rounded-md border border-gray-300 min-w-0 w-full text-sm p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        :class="props.icon ? 'pl-10' : ''"
        :placeholder="props.placeholder"
        :required="props.required"
        :value="props.modelValue"
        @input="
          $emit('update:modelValue', ($event.target as HTMLInputElement).value)
        "
        :disabled="props.disabled"
      />
      <span v-if="props.type === 'password' && props.formType === 'input'" class="absolute right-3 top-2">
        <IconEyeOff
          v-if="showPassword"
          class="w-6 h-6 cursor-pointer text-gray-400"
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
      :required="props.required"
      :value="props.modelValue"
      @input="
        $emit('update:modelValue', ($event.target as HTMLInputElement).value)
      "
      :id="props.id"
      rows="4"
      class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-md border-[1px] border-gray-300 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      :placeholder="props.placeholder"
    ></textarea>
  </div>
</template>
