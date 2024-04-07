<script setup lang="ts">
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  TransitionChild,
  TransitionRoot,
} from '@headlessui/vue'

interface Props {
  title: string
  message: string
  isOpen: boolean
}

interface Emits {
  (event: 'update:isOpen', value: boolean): boolean
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

function closeModal() {
  emit('update:isOpen', false)
}
</script>

<template>
  <TransitionRoot appear :show="props.isOpen" as="template">
    <Dialog as="div" class="relative z-10" @close="closeModal">
      <TransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/25" />
      </TransitionChild>

      <div class="fixed inset-0 overflow-y-auto">
        <div
          class="flex min-h-full items-center justify-center p-4 text-center"
        >
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <DialogPanel
              class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white dark:bg-darkCard p-6 text-left align-middle shadow-xl transition-all"
            >
              <div class="flex gap-3">
                <UIcon
                  name="i-fluent-chat-warning-16-filled"
                  class="text-orange-500 w-8 h-8"
                />
                <div>
                  <DialogTitle
                    as="h3"
                    class="text-lg font-medium leading-6 text-primary dark:text-whiteContent"
                  >
                    {{ props.title }}
                  </DialogTitle>
                  <div class="mt-2">
                    <p class="text-sm text-primary">
                      {{ props.message }}
                    </p>
                  </div>
                </div>
              </div>

              <div class="mt-4 flex gap-2 justify-end">
                <slot name="button" />
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>
