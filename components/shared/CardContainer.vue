<script setup lang="ts">
interface Props {
  title?: string
  widget?: boolean
}
const props = defineProps<Props>()
</script>

<template>
  <UContainer
    class="flex flex-col break-words shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-lg bg-clip-border py-1 z-none"
    :ui="{ padding: 'px-4 sm:px-4 lg:px-4' }"
  >
    <div v-if="props.title" class="mb-1">
      <span
        class="text-sm text-grayColor dark:text-whiteContent uppercase"
        :class="props.widget ? 'text-center' : 'text-left'"
      >
        {{ props.title }}
      </span>
    </div>
    <slot name="main" />
  </UContainer>
</template>
