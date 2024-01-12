<script setup lang="ts">
import { IconDatabaseOff } from '@tabler/icons-vue'
import PaginationComponent from './PaginationComponent.vue'

interface Props {
  columns: { [key: string]: any, key: string, sortable?: boolean, sort?: (a: any, b: any, direction: 'asc' | 'desc') => number, direction?: 'asc' | 'desc', class?: string }[]
  data: { [key: string]: any }[]
  pagination?: boolean
}

const props = defineProps<Props>()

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

const page = ref(1)
const pageCount = 5

const rows = computed(() => {
  return props.data.slice((page.value - 1) * pageCount, (page.value) * pageCount)
})
</script>

<template>
  <div class="flex flex-col items-stretch gap-4 mt-4">
    <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
      <UTable :empty-state="{ icon: 'i-heroicons-circle-stack-20-solid', label: 'No hay datos.' }" :columns="props.columns" :rows="rows" />
      <div v-if="props.data.length > 0" class="flex justify-center px-3 py-3.5 border-t border-gray-200 dark:border-gray-700">
        <UPagination v-model="page" :page-count="pageCount" :total="props.data.length" />
      </div>
    </div>
  </div>
</template>
