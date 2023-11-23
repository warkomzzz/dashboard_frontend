<script setup lang="ts">
interface Props {
  columns: string[]
  keys: any[]
  data: any[]
}

const props = defineProps<Props>()

const reduceObject = (obj: any, path: string[]) => {
  return path.reduce((acc, key) => {
    return acc[key]
  }, obj)
}
</script>

<template>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table
      class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"
    >
      <thead
        class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"
      >
        <tr>
          <th v-for="column in props.columns" scope="col" class="px-6 py-3">{{ column }}</th>
          <slot name="th" />
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(data, index) in props.data ?? []"
          class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700"
        >
          <td
            v-for="(key, index) in props.keys"
            :key="index"
            scope="row"
            class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
          > <span v-if="typeof key === 'object'">
              {{ reduceObject(data, key) }} objectsasas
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
</template>
