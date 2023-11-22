<script setup lang="ts">
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/vue'
import { IconCheck, IconSelector } from '@tabler/icons-vue'

interface Props {
  options: any[]
  modelValue: any
  placeholder: string
  label?: string
  prop: string
  name: string
  size?: string
}

interface Emits {
  (event: 'update:modelValue', value: string): boolean
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const handleSelect = (value: string) => {
  emit('update:modelValue', value)
}

const options = ref<{label: string, value: any}[]>([])

watch(
  () => props.options,
  (value) => {
    options.value = value?.map((o) => ({
      label: o[props.name],
      value: o[props.prop],
    }))
  },
  { immediate: true }
)


</script>

<template>
  <div>
    <Listbox
      as="div"
      :value="props.modelValue"
      @update:model-value="handleSelect"
    >
    <label
      v-if="props.label"
      class="block mb-1 text-sm font-medium text-primary dark:text-white"
      >{{ props.label }}</label
    >
      <div class="relative">
        <ListboxButton
          class="relative w-full cursor-default rounded-md bg-white dark:bg-gray-700 pl-3 pr-10 text-left shadow-md focus:outline-none focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white/75 focus-visible:ring-offset-2 focus-visible:ring-offset-orange-300 sm:text-sm"
          :class="[
            props.size === 'sm' ? 'py-2' : 'py-[11px]',
          ]"
          >
          <span class="block truncate">{{
            options?.find((o) => o.value === props.modelValue)?.label ??
            props.placeholder
          }}</span>
          <span
            class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2"
          >
            <IconSelector class="h-5 w-5 text-gray-400" aria-hidden="true" />
          </span>
        </ListboxButton>

        <transition
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <ListboxOptions
            class="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white dark:bg-gray-700 py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm"
          >
            <ListboxOption
              v-slot="{ active, selected }"
              v-for="option in options"
              :key="option.label"
              :value="option.value"
              as="template"
            >
              <li
                :class="[
                  active ? 'bg-blue-100 text-blue-900' : 'text-gray-900 dark:text-white',
                  'relative cursor-default select-none py-2 pl-10 pr-4',
                ]"
              >
                <span
                  :class="[
                    selected ? 'font-medium' : 'font-normal',
                    'block truncate',
                  ]"
                  >{{ option.label }}</span
                >
                <span
                  v-if="selected"
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-amber-600"
                >
                  <IconCheck class="h-5 w-5" aria-hidden="true" />
                </span>
              </li>
            </ListboxOption>
          </ListboxOptions>
        </transition>
      </div>
    </Listbox>
  </div>
</template>
