<script setup lang="ts">
import { Switch } from '@headlessui/vue'

interface Props {
  modelValue: boolean
  darkMode: boolean
  colorOn?: string
  colorOff?: string
  iconOn?: any
  iconOff?: any
}

interface Emit {
  (event: 'update:modelValue', value: boolean): boolean
}

const props = defineProps<Props>()
const emit = defineEmits<Emit>()


</script>

<template>
  <Switch
    v-model="props.modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    :class="props.modelValue ? props.colorOn : props.colorOff"
    class="relative inline-flex h-[25px] w-[50px] items-center rounded-full border"
  >
    <!-- <span class="sr-only">Enable notifications</span> -->
    <component :is="props.iconOn"  v-if="props.modelValue"
      class="absolute left-2 top-[25%] h-3 w-3 text-white pointer-events-none"/>
    <component :is="props.iconOff"  v-if="!props.modelValue"
      class="absolute right-2 top-[25%] h-3 w-3 text-white pointer-events-none"/>
    <span
      :class="props.modelValue ? 'translate-x-[28px]' : 'translate-x-[1px]'"
      class="inline-block h-[19px] w-[19px] transform rounded-full bg-white transition"
    />
  </Switch>
</template>
