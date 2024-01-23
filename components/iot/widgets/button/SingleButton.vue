<script setup lang="ts">
import ButtonWidget from './ButtonWidget.vue'
import type { WidgetElement } from '@/interfaces/device'

interface Props {
  config: WidgetElement
}

const props = defineProps<Props>()

const send = ref<boolean>(false)
function handleButton() {
  send.value = true
  setTimeout(() => {
    send.value = false
  }, 300)
}
</script>

<template>
  <div class="flex justify-between items-center">
    <ButtonWidget
      class="px-4 py-1 min-w-[75px]"
      :color="props.config.fontColor"
      @click="handleButton"
    >
      <template #name>
        <span>
          {{ props.config.textButton }}
        </span>
      </template>
    </ButtonWidget>
    <UIcon
      name="material-symbols:circle"
      class="w-7 h-7"
      :color="send ? '#08f0c1' : '#67748E'"
    />
  </div>
</template>
