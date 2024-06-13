<script setup lang="ts">
interface Props {
  rows: any[];
  columns: any[];
  pageCount?: number;
  actions?: (row: any, index: number) => any[];
}

const props = defineProps<Props>();
const page = ref(1);
const pageCount = 5;

const rows = computed(() => {
  return props.rows?.slice(
    (page.value - 1) * pageCount,
    page.value * pageCount
  );
});
</script>

<template>
  <div>
    <UTable :rows="rows" :columns="props.columns">
      <template #name-data="{ row }">
        <div class="flex items-center">
          <div class="flex flex-col">
            <span class="text-sm font-semibold">{{ row.name }}</span>
          </div>
        </div>
      </template>
      <template #actions-data="{ row, index }">
        <UDropdown :items="props.actions ? props.actions(row, index) : []">
          <UButton
            color="gray"
            variant="ghost"
            icon="i-heroicons-ellipsis-horizontal-20-solid"
          />
        </UDropdown>
      </template>
    </UTable>
    <div
      class="flex justify-center px-3 py-3.5 border-t border-gray-200 dark:border-gray-700"
    >
      <UPagination
        v-model="page"
        :page-count="pageCount"
        :total="props.rows?.length"
      />
    </div>
  </div>
</template>
