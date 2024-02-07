<script setup lang="ts">
import { useNotification } from '@/composables/useNotification'

const { width } = useWindowSize()
const positionPopover = computed(() => width.value < 1024 ? 'bottom' : 'bottom-end')

const { notifications, readNotification } = useNotification()
watch(
  () => readNotification.isSuccess.value,
  (isSuccess) => {
    if (isSuccess)
      readNotification.reset()
  },
)
</script>

<template>
  <UPopover :popper="{ arrow: true, placement: positionPopover }">
    <UChip :text="notifications.length" size="xl" :show="notifications.length > 0" class="m-1" position="top-left">
      <UButton v-if="width > 1024" color="white" variant="ghost" icon="heroicons-solid:bell" class="p-0" />
      <UButton v-else color="white" icon="heroicons-solid:bell">
        Notificaciones
      </UButton>
    </UChip>
    <template #panel>
      <h2 class="p-4 font-semibold">
        Notificaciones.
      </h2>
      <div class="p-4 overflow-y-auto max-h-[50vh]">
        <article v-for="(notification, index) in notifications" :key="index" class="flex flex-col">
          <header class="flex gap-4 items-center">
            <UIcon name="heroicons-solid:exclamation" class="w-6 h-6 text-primary" />
            <h3 class="mb-2 font-medium">
              Anomalía Detectada.
            </h3>
          </header>
          <div class="flex items-center justify-between w-[400px] pl-10">
            <p class="text-sm pr-4">
              Anomalía en {{ notification.variableFullName }} del
              {{ notification.dName }}.
            </p>
            <UButton color="red" icon="heroicons-solid:trash" @click="readNotification.mutate(notification._id)" />
          </div>
          <span class="text-xs text-gray-400 ml-10 mt-4">
            {{ new Intl.DateTimeFormat('es-CL', {
              timeStyle: 'medium',
              dateStyle: 'medium',
            }).format(new Date(notification.createdAt)) }}
          </span>
          <UDivider
            icon="mdi:warning-circle-outline"
            class="my-2"
            :ui="{ border: { size: { horizontal: 'border-t-2' } } }"
          />
        </article>
      </div>
    </template>
  </UPopover>
</template>
