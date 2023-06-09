<template>
  <table
    class="items-center w-full mb-0 align-top border-gray-200 text-slate-500 mt-4"
  >
    <thead class="align-bottom">
      <tr>
        <th
          v-for="(header, index) in headers"
          :key="index"
          class="px-6 py-3 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
        >
          {{ header }}
        </th>
        <th
          v-if="actions"
          class="px-6 py-3 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
        >
          Acción
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in data" :key="index">
        <slot :row="item" :index="index">
          <td
            v-for="(column, idx) in columns"
            :key="idx"
            class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
          >
            <div class="flex px-2 py-1">
              <h6 class="mb-0 leading-normal text-sm">
                {{ itemValue(item, column) }}
              </h6>
            </div>
          </td>
          <td
            v-if="actions"
            class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            @click="
              () => {
                $emit('selected', item)
              }
            "
          >
            <slot name="actions" />
          </td>
        </slot>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
  headers: {
    type: Array,
    default: () => [],
  },
  columns: {
    type: Array,
    default: () => [],
  },
  actions: {
    type: Boolean,
    default: false,
  },
})

const { data, headers, columns, actions } = toRefs(props)

const itemValue = (item, column) => {
  return column.split('.').reduce((o, i) => o[i], item)
}

defineEmits(['selected'])
</script>
