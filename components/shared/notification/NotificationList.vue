<script setup lang="ts">
import { IconBellFilled, IconTrash } from '@tabler/icons-vue';
import { useNotification } from '@/composables/useNotification';
import BaseButton from '@/components/shared/BaseButton.vue';

const { notifications, readNotification } = useNotification();
const showNotifications = ref(false);

interface Props {
  colorIcon?: string;
  width: number;
}

watch(
  () => readNotification.isSuccess.value,
  (isSuccess) => {
    if (isSuccess) {
      readNotification.reset();
    }
  },
);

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
        <IconBellFilled
          :class="props.colorIcon"
          class="dark:text-whiteContent/70 text-primary"
        />
        <span
          v-if="notifications?.length > 0 && props.width > 1024"
          class="absolute sm:top-2 sm:right-2 right-[16rem] top-[0.5rem] flex h-2 w-2"
        >
          <span
            class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"
          ></span>
          <span
            class="relative inline-flex rounded-full bg-sky-500 text-whiteContent h-2 w-2"
          ></span>
        </span>
        <span class="static lg:hidden text-whiteContent/70"
          >Notificaciones</span
        >
        <span
          v-if="notifications?.length > 0 && props.width < 1024"
          class="flex items-center justify-center"
        >
          <span
            class="animate-ping absolute ml-2 h-5 w-5 rounded-full bg-sky-400 opacity-75"
          ></span>
          <span
            class="relative inline-flex ml-2 rounded-full bg-sky-500 text-whiteContent p-1 px-2"
            >{{ notifications?.length }}</span
          >
        </span>
      </button>
    </template>
    <div v-if="notifications?.length === 0 || !notifications">
      <span> No hay notificaciones </span>
    </div>
    <div class="overflow-y-auto max-h-[50vh]">
      <article
        v-for="notification in notifications"
        :key="notification.variable"
        class="mt-2 hover:bg-slate-50 dark:hover:bg-slate-700 p-2 text-xs"
      >
        <header>
          <h3 class="text-red-400 font-extrabold">
            {{
              new Intl.DateTimeFormat('es-CL', {
                timeStyle: 'medium',
                dateStyle: 'medium',
              }).format(new Date(notification.createdAt))
            }}
          </h3>
        </header>
        <main class="flex items-center justify-evenly mt-2">
          <ul>
            <li class="flex gap-1">
              <span class="font-bold">Device: </span>
              <p>{{ notification.dId }}</p>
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
              <p>{{ notification.limit }}</p>
            </li>
            <li class="flex gap-1">
              <span class="font-bold">Value: </span>
              <p>{{ notification.value }}</p>
            </li>
          </ul>
          <BaseButton
            class="p-0"
            @click="readNotification.mutate(notification._id)"
          >
            <template #name>
              <IconTrash :size="20" />
            </template>
          </BaseButton>
        </main>
      </article>
    </div>
  </el-popover>
</template>
