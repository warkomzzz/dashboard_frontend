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

const itemsPerPage = 5

const startOffSet = ref(0)
const endOffSet = ref(startOffSet.value + itemsPerPage)

watch(
  () => startOffSet.value,
  () => {
    endOffSet.value = startOffSet.value + itemsPerPage
  },
  { immediate: true },
)

const pageCount = computed(() => Math.ceil(props.data?.length / itemsPerPage))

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
    <div v-if="currentData && currentData.length === 0" class="w-full text-center text-xs text-primary mt-4">
      <IconDatabaseOff class="w-8 h-8 mx-auto" />
      <span>No hay datos</span>
    </div>
    <div v-else class="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table
        class="w-full text-sm text-center rtl:text-right text-gray-500 dark:text-gray-400"
      >
        <thead
          class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"
        >
          <tr>
            <th v-for="(column, index) in props.columns" :key="index" scope="col" class="px-6 py-3">
              {{ column }}
            </th>
            <slot name="th" />
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(dataTable, index) in currentData ?? []"
            :key="index"
            class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700"
          >
            <td
              v-for="(key, idx) in props.keys"
              :key="idx"
              scope="row"
              class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
            >
              <span v-if="typeof key === 'object'">
                {{ reduceObject(dataTable, key) }}
              </span>
              <span v-else>
                {{ dataTable[key] }}
              </span>
            </td>
            <slot name="td" :data="dataTable" />
          </tr>
        </tbody>
      </table>
    </div>
    <PaginationComponent v-if="currentData && currentData.length > 0 && props.pagination" class="self-center" :page-count="pageCount" @on-page-change="onPageChange" />
  </div>
</template>
