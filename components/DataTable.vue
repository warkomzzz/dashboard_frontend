<script setup lang="ts">

interface Props {
  tableAverage: [{
    dId: string,
    variableFullName: string,
    value: number,
    time: Date
  }]
  columns: [{
    label: string,
    prop: string
  }]
}

const props = defineProps<Props>()

const searchedData = ref([])
const pagination = ref({
  perPage: 5,
  currentPage: 1,
  perPageOptions: [5, 10, 25, 50],
  total: 0
})
const queriedData = computed(() => {
  let result = props.tableAverage
  if (searchedData.length > 0) {
    result = searchedData
  }
  return result.slice(from.value, to.value)
})
const to = computed(() => {
  let highBound = from.value + pagination.value.perPage
  if (total.value < highBound) {
    highBound = total.value
  }
  return highBound
})
const from = computed(() => {
  return pagination.value.perPage * (pagination.value.currentPage - 1)
})
const total = computed(() => {
  return searchedData.value.length > 0
    ? searchedData.value.length
    : props.tableAverage.length
})

</script>

<template>
  <Card class="mt-4" title="Caudal Promedio">
        <template #main>
          <label class="text-sm text-gray-500"> Datos por pagina </label>
          <el-select
            v-model="pagination.perPage"
            class="mb-3 w-20"
            size="small"
            placeholder="Per page"
          >
            <el-option
              v-for="item in pagination.perPageOptions"
              :key="item"
              :label="item"
              :value="item"
            >
            </el-option>
          </el-select>
          <el-table :data="queriedData">
            <el-table-column
              v-for="item in props.columns"
              :key="item.prop"
              :prop="item.prop"
              :label="item.label"
            />
          </el-table>
          <div class="flex items-center justify-center">
            <el-pagination
              v-model:current-page="pagination.currentPage"
              :page-size="pagination.perPage"
              :pager-count="5"
              layout="prev, pager, next"
              :total="total"
            />
          </div>
        </template>
      </Card>
</template>
