<script setup lang="ts">
import draggable from 'vuedraggable'
import TaskCard from '@/components/management/kanban/TaskCard.vue'
import { useTasks } from '@/composables/useTasks'
import type { Task } from '../../interfaces/task';

definePageMeta({
  middleware: ['auth', 'erp'],
  layout: 'layout-manage',
})

const { tasks, updateTaskStatusMutate } = useTasks()
interface ColumnTask {
  title: string
  tasks: Task[] | undefined
}

const columns = ref<ColumnTask[]>()

watch(
  () => tasks.value,
  () => {
    columns.value = [
      {
        title: 'Abierta',
        tasks: tasks.value?.filter(task => task.status === 'Abierta'),
      },
      {
        title: 'En progreso',
        tasks: tasks.value?.filter(task => task.status === 'En progreso'),
      },
      {
        title: 'Pausada',
        tasks: tasks.value?.filter(task => task.status === 'Pausada'),
      },
      {
        title: 'Cerrada',
        tasks: tasks.value?.filter(task => task.status === 'Cerrada'),
      },
    ]
  },
  { immediate: true },
)

async function onEnd(id: string) {
  const task = tasks.value?.find(task => task.id === id)
  const status = columns.value?.find(column => column.tasks?.includes(task!))
    ?.title as string
  await updateTaskStatusMutate({ id, status })
}
</script>

<template>
  <UCard id="app">
    <template #header>
      <h2 class="text-2xl font-bold dark:text-whiteContent text-grayColor">
        Tablero de tareas
      </h2>
    </template>
    <div class="flex justify-center">
      <div class="min-h-screen flex overflow-x-scroll pt-8">
        <div
          v-for="column in columns"
          :key="column.title"
          class="rounded-lg px-3 py-3 min-w-[320px] w-[320px]"
        >
          <p class="font-semibold font-sans tracking-wide text-sm mb-4">
            {{ column.title }}
          </p>
          <draggable
            :list="column.tasks"
            item-key="id"
            :animation="200"
            ghost-class="ghost-card"
            group="tasks"
            as="div"
            class="p-4 mb-6 space-y-6 bg-gray-200 dark:bg-darkCard rounded-xl min-w-20"
            @end="(event) => onEnd(event.item._underlying_vm_.id)"
          >
            <template #item="{ element: task }">
              <TaskCard :task="task" class="cursor-move" />
            </template>
            <!-- Each element from here will be draggable and animated. Note :key is very important here to be unique both for draggable and animations to be smooth & consistent. -->
            <!-- </transition-group> -->
          </draggable>
        </div>
      </div>
    </div>
  </UCard>
</template>

<style scoped>
.ghost-card {
  opacity: 0.5;
  background: #f7fafc;
  border: 1px solid #4299e1;
}
</style>
