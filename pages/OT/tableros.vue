<script setup lang="ts">
import draggable from 'vuedraggable'
import TaskCard from '@/components/management/kanban/TaskCard.vue'
import { useTasks } from '@/composables/useTasks'

definePageMeta({
  middleware: ['authentication', 'erp'],
  layout: 'layout-manage',
})

const { tasks, updateTaskMutate } = useTasks()

const columns = ref()

watch(
  () => tasks.value,
  () => {
    columns.value = [
      {
        title: 'Abierta',
        tasks: tasks.value?.filter((task) => task.status === 'Abierta'),
      },
      {
        title: 'En progreso',
        tasks: tasks.value?.filter((task) => task.status === 'En progreso'),
      },
      {
        title: 'Pausada',
        tasks: tasks.value?.filter((task) => task.status === 'Pausada'),
      },
      {
        title: 'Cerrada',
        tasks: tasks.value?.filter((task) => task.status === 'Cerrada'),
      },
    ]
  },
  { immediate: true },
)

const onEnd = async (id: string) => {
  const task = tasks.value?.find((task) => task._id === id)
  const status = columns.value?.find((column) => column.tasks.includes(task))
    ?.title
  await updateTaskMutate({ id: id, status: status })
}
</script>

<template>
  <div id="app">
    <div class="flex justify-center">
      <div class="min-h-screen flex overflow-x-scroll py-12">
        <div
          v-for="column in columns"
          :key="column.title"
          class="rounded-lg px-3 py-3 column-width rounded mr-4"
        >
          <p class="font-semibold font-sans tracking-wide text-sm">
            {{ column.title }}
          </p>
          <draggable
            :list="column.tasks"
            item-key="_id"
            :animation="200"
            ghost-class="ghost-card"
            group="tasks"
            as="div"
            class="p-4 mb-6 space-y-6 bg-gray-200 rounded-xl min-w-20"
            @end="(event) => onEnd(event.item._underlying_vm_._id)"
          >
            <template #item="{ element: task }">
                <task-card :task="task" class="mt-3 cursor-move"></task-card>
            </template>
            <!-- Each element from here will be draggable and animated. Note :key is very important here to be unique both for draggable and animations to be smooth & consistent. -->
            <!-- </transition-group> -->
          </draggable>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.column-width {
  min-width: 320px;
  width: 320px;
}
/* Unfortunately @apply cannot be setup in codesandbox,
but you'd use "@apply border opacity-50 border-blue-500 bg-gray-200" here */
.ghost-card {
  opacity: 0.5;
  background: #f7fafc;
  border: 1px solid #4299e1;
}
</style>
