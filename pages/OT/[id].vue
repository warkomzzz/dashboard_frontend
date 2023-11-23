<script setup lang="ts">
import { IconSchemaOff } from '@tabler/icons-vue'
import { useRouter } from 'vue-router'
import { CardContainer, TableComponent, BaseButton } from '~~/components/shared'
import FormOTComponent from '~~/components/management/FormOTComponent.vue'

definePageMeta({
  middleware: ['authentication', 'erp'],
  layout: 'layout-manage',
})

interface OTForm {
  [key: string]: string | number | boolean | Date | null | undefined
  orderNumber: string
  description: string
  assignedTo: string
  assignedBy: string
  status: string
  priority: string
}

interface Task {
  _id: string
  name: string
  workOrderId: string
  assetId: string
  description: string
  userId: string
  status: string
  priority: string
  type: string
  createdAt: string
  updatedAt: string
}

const route = useRouter()

const { workOrder } = useWorkOrder(route.currentRoute.value.params.id as string)
const { tasks } = useTask(route.currentRoute.value.params.id as string)

const headers = [
  'Nombre',
  'Orden de trabajo',
  'Activo',
  'Técnico',
  'Tipo de tarea',
  'Estado',
  'Prioridad',
]

const keys = [
  'name',
  'workOrderId',
  'assetId',
  'userId',
  'type',
  'status',
  'priority',
]

const taskArray = ref<Task[]>()

const form = ref<OTForm>({
  orderNumber: '',
  description: '',
  assignedTo: '',
  assignedBy: '',
  status: '',
  priority: '',
  value: undefined,
})

watch(
  workOrder,
  (value) => {
    if (value) {
      Object.keys(form.value).forEach((key) => {
        form.value[key] = (value as any)[key] || form.value[key]
      })
      form.value.assignedBy = value.assignedBy?._id
      form.value.assignedTo = value.assignedTo?._id
    }
  },
  { immediate: true },
)

watch(
  () => tasks.value,
  () => {
    taskArray.value = tasks.value?.map((task) => {
      return {
        ...task,
        workOrderId: task.workOrderId?.orderNumber,
        assetId: task.assetId?.name,
        userId: task.userId?.name,
      }
    })
  },
  { immediate: true },
)
</script>

<template>
  <div class="h-[calc(100vh-156px)] flex flex-col justify-center">
    <FormOTComponent :edit="true" :work-order="form">
      <div v-if="taskArray?.length === 0">
        <IconSchemaOff class="w-12 h-12 mx-auto text-darkCard" />
        <p class="text-center text-gray-500">No hay tareas registradas</p>
      </div>
      <CardContainer v-else>
        <template #main>
          <TableComponent
            :columns="headers"
            :data="taskArray ?? []"
            :keys="keys"
          >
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
    </FormOTComponent>
  </div>
</template>
