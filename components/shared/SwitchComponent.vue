<script setup lang="ts">
import { Switch } from '@headlessui/vue'

interface Props {
  modelValue: boolean
  darkMode: boolean
  colorOn?: string
  colorOff?: string
  iconOn?: any
  iconOff?: any
  size?: string
  activeText?: string
  inactiveText?: string
  loading?: boolean
}

interface Emit {
  (event: 'update:modelValue', value: boolean): boolean
}

const props = defineProps<Props>()
const emit = defineEmits<Emit>()

function translate(value: boolean) {
  return value && props.size === 'sm' ? 'translate-x-[21px]' : value && props.size !== 'sm' ? 'translate-x-[28px]' : 'translate-x-[1px]'
}
</script>

<template>
  <div class="flex justify-center items-center gap-2">
    <span v-if="props.activeText">{{ props.activeText }}</span>
    <Switch
      v-model="props.modelValue"
      :aria-disabled="props.loading"
      :class="[props.modelValue ? props.colorOn : props.colorOff,
               props.size === 'sm' ? 'w-[40px] h-[20px]' : 'w-[50px] h-[25px]',
               props.loading ? 'cursor-wait' : 'cursor-pointer',
      ]"
      class="relative inline-flex items-center rounded-full border"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <!-- <span class="sr-only">Enable notifications</span> -->
      <component
        :is="props.iconOn" v-if="props.modelValue"
        class="absolute left-2 top-[25%] h-3 w-3 text-white pointer-events-none"
      />
      <component
        :is="props.iconOff" v-if="!props.modelValue"
        class="absolute right-2 top-[25%] h-3 w-3 text-white pointer-events-none"
      />
      <span
        :class="[translate(props.modelValue),
                 props.size === 'sm' ? 'w-[16px] h-[16px]' : 'w-[19px] h-[19px]',
        ]"
        class="inline-block transform rounded-full bg-white transition"
      />
    </Switch>
    <span v-if="props.inactiveText" class="w-min">{{ props.inactiveText }}</span>
  </div>
</template>
