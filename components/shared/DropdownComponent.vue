<script setup lang="ts">
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
import { IconChevronDown } from '@tabler/icons-vue';

interface Props {
  options: {
    name: string
    icon: any
    function?: () => void
  }[]
  title: string
}

const props = defineProps<Props>()


</script>


<template>
  <div>
    <Menu as="div" class="relative inline-block text-left">
      <div>
        <MenuButton
          class="inline-flex w-max justify-center rounded-md px-4 py-2 text-sm font-medium items-center text-darkCard dark:text-white hover:bg-[#D6DAE7] dark:hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
        >
            {{ props.title }}
          <IconChevronDown
            class="-mr-1 ml-2 h-5 w-5 text-darkCard dark:text-blue-200"
            aria-hidden="true"
          />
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
          class="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
        >
          <div class="px-1 py-1">
            <MenuItem v-slot="{ active }" v-for="option in props.options" :key="option.name">
              <button
                :class="[
                  active ? 'bg-blue-100 text-primary' : 'text-gray-900',
                  'group flex w-full items-center rounded-md px-2 py-2 text-sm',
                ]"
                @click="option.function"
              >
                <component
                  :is="option.icon"
                  :active="active"
                  class="mr-2 h-5 w-5 text-darkCard"
                  aria-hidden="true"
                />
                <span>
                  {{ option.name }}
                </span>
              </button>
            </MenuItem>

          </div>
        </MenuItems>
      </transition>
    </Menu>
  </div>
</template>
