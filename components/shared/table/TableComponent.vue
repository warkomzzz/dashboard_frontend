<script setup lang="ts">
import { IconDatabaseOff } from '@tabler/icons-vue'
import PaginationComponent from './PaginationComponent.vue'

interface Props {
  columns: string[]
  keys: any[]
  data: any[]
  pagination?: boolean
}

const props = defineProps<Props>()

function reduceObject(obj: any, path: string[]) {
  return path.reduce((acc, key) => {
    return acc[key]
  }, obj)
}

const itemsPerPage = 8

const startOffSet = ref(0)
const endOffSet = ref(startOffSet.value + itemsPerPage)

watch(startOffSet, (nOff) => {
  endOffSet.value = startOffSet.value + itemsPerPage
})

const pageCount = Math.ceil(props.data?.length / itemsPerPage)

const currentData = computed(() =>
  props.data?.slice(startOffSet.value, endOffSet.value),
)

function onPageChange(pageNumber: number) {
  const newOffSet = (pageNumber - 1) * itemsPerPage
  startOffSet.value = newOffSet
}
</script>

<template>
  <div class="flex flex-col items-stretch gap-4 mt-4">
    <div v-if="!currentData" class="w-full text-center text-xs text-primary mt-4">
      <IconDatabaseOff class="w-8 h-8 mx-auto" />
      <span>No hay datos</span>
    </div>
    <div v-else class="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table
        class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"
      >
        <thead
          class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"
        >
          <tr>
            <th v-for="column in props.columns" scope="col" class="px-6 py-3">
              {{ column }}
            </th>
            <slot name="th" />
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(data, index) in currentData ?? []"
            class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700"
          >
            <td
              v-for="(key, index) in props.keys"
              :key="index"
              scope="row"
              class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
            >
              <span v-if="typeof key === 'object'">
                {{ reduceObject(data, key) }}
              </span>
              <span v-else>
                {{ data[key] }}
              </span>
            </td>
            <slot name="td" :data="data" />
          </tr>
        </tbody>
      </table>
    </div>
    <PaginationComponent v-if="currentData && props.pagination" class="self-center" :page-count="pageCount" @on-page-change="onPageChange" />
  </div>
</template>
