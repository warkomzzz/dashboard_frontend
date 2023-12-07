<script setup lang="ts">
import { IconBellFilled, IconTrash } from '@tabler/icons-vue'
import { useNotification } from '@/composables/useNotification'
import BaseButton from '@/components/shared/BaseButton.vue'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'

const { notifications, readNotification } = useNotification()
const showNotifications = ref(false)

interface Props {
  colorIcon?: string
  width: number
}

watch(
  () => readNotification.isSuccess.value,
  (isSuccess) => {
    if (isSuccess) {
      readNotification.reset()
    }
  },
)

const props = defineProps<Props>()
</script>

<template>
  <Menu as="div" class="relative inline-block text-left">
    <div>
      <MenuButton
        class="inline-flex w-full justify-center items-center rounded-md px-4 py-2 text-sm font-medium text-white dark:hover:bg-black/30 hover:bg-[#D6DAE7] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
      >
        <IconBellFilled
          :class="props.colorIcon"
          class="dark:text-whiteContent/70 text-primary"
        />
        <span
          v-if="notifications?.length > 0 && props.width > 1024"
          class="absolute sm:top-2 right-[18px] top-[0.5rem] flex h-2 w-2"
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
            class="relative inline-flex ml-2 rounded-full bg-sky-500 text-whiteContent p-1 px-[10px]"
            >{{ notifications?.length }}</span
          >
        </span>
      </MenuButton>
    </div>

    <transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <MenuItems
        class="absolute right-[-4.6rem] sm:right-0 w-fit min-w-[300px] mt-2 origin-top-right divide-y divide-gray-100 rounded-md bg-white dark:bg-darkCard shadow-lg ring-1 ring-black/5 focus:outline-none"
      >
        <div class="px-1 py-1 w-fit ">
          <div class="p-4" v-if="notifications?.length === 0 || !notifications">
            <span> No hay notificaciones </span>
          </div>
          <div class="overflow-y-auto max-h-[50vh]">
            <MenuItem
              v-slot="{ active }"
              v-for="notification in notifications"
              :key="notification.variable"
              class="mt-2 hover:bg-slate-50 dark:hover:bg-slate-700 p-2 text-xs"
              as="article"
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
            </MenuItem>
          </div>
        </div>
      </MenuItems>
    </transition>
  </Menu>
</template>
