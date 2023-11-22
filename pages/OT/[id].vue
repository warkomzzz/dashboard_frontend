<script setup lang="ts">
import { useRouter } from 'vue-router';
import { CardContainer, TableComponent, BaseButton } from '~~/components/shared';

definePageMeta({
  middleware: ['authentication'],
  layout: 'layout-manage',
});

interface Task {
  _id: string;
  name: string;
  workOrderId: string;
  assetId: string;
  description: string;
  userId: string;
  status: string;
  priority: string;
  type: string;
  createdAt: string;
  updatedAt: string;
}

const route = useRouter();

const { tasks } = useTask(route.currentRoute.value.params.id as string);

const headers = [
  'Nombre',
  'Orden de trabajo',
  'Activo',
  'Técnico',
  'Tipo de tarea',
  'Estado',
  'Prioridad',
];

const keys = [
  'name',
  'workOrderId',
  'assetId',
  'userId',
  'type',
  'status',
  'priority',
];

const taskArray = ref<Task[]>();

watch(() => tasks.value, () => {
  taskArray.value = tasks.value?.map((task) => {
    return {
      ...task,
      workOrderId: task.workOrderId?.orderNumber,
      assetId: task.assetId?.name,
      userId: task.userId?.name,
    };
  });
}, { immediate: true });

</script>

<template>
  <div>
    <CardContainer>
      <template #main>
        <TableComponent :columns="headers" :data="taskArray ?? []" :keys="keys">
          <template #th>
            <th>Acción</th>
          </template>
          <template #td="{ data }">
            <td>
              <BaseButton @click="router.push(`/OT/${data._id}`)">
                <template #name> Editar </template>
              </BaseButton>
            </td>
          </template>
        </TableComponent>
      </template>
    </CardContainer>
  </div>
</template>
