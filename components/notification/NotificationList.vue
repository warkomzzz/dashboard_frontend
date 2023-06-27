<script setup lang="ts">
import { IconBellFilled, IconTrash } from '@tabler/icons-vue'
import { useNotification } from '../../composables/useNotification'
import { unixToDate } from '~~/utils/functions'

const { notifications, readNotification } = useNotification()
const showNotifications = ref(false)

interface Props {
  colorIcon?: string
}

const props = defineProps<Props>();
</script>

<template>
  <el-popover
    placement="bottom"
    title="Notificaciones"
    :width="400"
    :visible="showNotifications"
  >
    <template #reference>
      <button
        class="middle relative none center w-full sm:w-auto flex items-center justify-center rounded-lg p-2 font-sans text-xs font-bold uppercase text-slate-500 transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        data-ripple-dark="true"
        data-popover-target="notifications-menu"
        @click="showNotifications = !showNotifications"
      >
        <IconBellFilled :class="props.colorIcon" class="dark:text-white" />
        <span
          v-if="notifications.length > 0"
          class="absolute sm:top-2 sm:right-2 right-[16rem] top-[0.5rem] flex h-2 w-2"
        >
          <span
            class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"
          ></span>
          <span
            class="relative inline-flex rounded-full h-2 w-2 bg-sky-500"
          ></span>
        </span>
        <span class="static sm:hidden text-slate-500">Notificaciones</span>
      </button>
    </template>
    <div v-if="notifications.length === 0">
      <span> No hay notificaciones </span>
    </div>
    <article
      v-for="notification in notifications"
      :key="notification.variable"
      class="mt-2 hover:bg-slate-50 dark:hover:bg-slate-700 p-2 text-xs"
    >
      <header>
        <h3 class="text-red-400 font-extrabold">
          {{ unixToDate(notification.time) }}
        </h3>
      </header>
      <main class="flex items-center justify-evenly mt-2">
        <ul>
          <li class="flex gap-1">
            <span class="font-bold">Device: </span>
            <p>{{ notification.deviceName }}</p>
          </li>
          <li class="flex gap-1">
            <span class="font-bold">Variable: </span>
            <p>{{ notification.variableFullName }}</p>
          </li>
          <li class="flex gap-1">
            <span class="font-bold">Condition: </span>
            <p>{{ notification.condition }}</p>
          </li>
          <li class="flex gap-1">
            <span class="font-bold">Limite: </span>
            <p>{{ notification.value }}</p>
          </li>
          <li class="flex gap-1">
            <span class="font-bold">Value: </span>
            <p>{{ notification.payload.value }}</p>
          </li>
        </ul>
        <BaseButton
          class="p-1"
          color="red"
          @click="readNotification(notification.id)"
        >
          <template #name>
            <IconTrash size="25" />
          </template>
        </BaseButton>
      </main>
    </article>
  </el-popover>
</template>
