<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { TaskForm } from '../../interfaces/task'
import type { WorkOrder } from '../../interfaces/workorder'
import { BaseButton, CardContainer, TableComponent } from '~~/components/shared'
import FormOTComponent from '~~/components/management/FormOTComponent.vue'
import ModalComponent from '~~/components/shared/ModalComponent.vue'
import FormTaskComponent from '~~/components/management/FormTaskComponent.vue'
import DialogComponent from '~~/components/shared/DialogComponent.vue'

definePageMeta({
  middleware: ['auth', 'erp'],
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
  observation?: string
  type: string
  createdAt: string
  updatedAt: string
}

const route = useRouter()
const isActive = ref<boolean>(false)
const toast = useToast()
const router = useRouter()

const { workOrder, updateWorkOrderMutation } = useWorkOrder(route.currentRoute.value.params.id as string)
const { tasksByOrder, deleteTaskMutate } = useTask(route.currentRoute.value.params.id as string)

const COLUMNS = [
  {
    label: 'Nombre',
    key: 'name',
  },
  {
    label: 'Orden de trabajo',
    key: 'workOrderId',
  },
  {
    label: 'Activo',
    key: 'assetId',
  },
  {
    label: 'Técnico',
    key: 'userId',
  },
  {
    label: 'Tipo de tarea',
    key: 'type',
  },
  {
    label: 'Estado',
    key: 'status',
  },
  {
    label: 'Prioridad',
    key: 'priority',
  },
  {
    label: 'Acciones',
    key: 'actions',
  }
]

const taskArray = ref<Task[]>()

function items(row: WorkOrder) {
  return [
    [{
      label: 'Delete',
      icon: 'i-heroicons-trash-20-solid',
      click: () => {
        toast.add({
          id: 'delete',
          title: 'Eliminar cliente',
          description: '¿Estás seguro de eliminar al cliente?',
          color: 'orange',
          icon: 'i-heroicons-solid-exclamation-circle',
          actions: [
            {
              label: 'Eliminar',
              click: async () => {
                await deleteTaskMutate(row.id)
              },
            },
            {
              label: 'Cancelar',
              click: () => {
                toast.remove('delete')
              },
            },
          ],
        })
      },
    }],
  ]
}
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
      form.value.assignedBy = value.assignedBy?.id
      form.value.assignedTo = value.assignedTo?.id
    }
  },
  { immediate: true },
)

const formTask = ref<TaskForm>({
  name: '',
  workOrderId: '',
  assetId: '',
  description: '',
  userId: '',
  status: '',
  priority: '',
  type: '',
  observation: '',
})

watch(
  () => tasksByOrder.value,
  () => {
    taskArray.value = tasksByOrder.value?.map((task) => {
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

async function updateWorkOrder(workOrder: WorkOrder) {
  try {
    await updateWorkOrderMutation(workOrder)
    toast.add({
      title: 'Orden de trabajo actualizada',
      description: 'La orden de trabajo ha sido actualizada correctamente',
      icon: 'i-heroicons-information-circle',
      color: 'green',
    })
    route.push('/OT')
  }
  catch (error: any) {
    toast.add({
      title: 'Error',
      description: error.message,
      icon: 'i-heroicons-information-circle',
      color: 'red',
    })
  }
}
</script>

<template>
  <div class="h-[calc(100vh-156px)] flex flex-col justify-center">
    <FormOTComponent :edit="true" :work-order="form" @work-order="updateWorkOrder">
      <div v-if="taskArray?.length === 0">
        <IconSchemaOff class="w-12 h-12 mx-auto text-darkCard" />
        <p class="text-center text-gray-500">
          No hay tareas registradas
        </p>
      </div>
      <UCard v-else>
        <template #header>
          Tareas
        </template>
          <TableComponent
            :columns="COLUMNS"
            :rows="taskArray ?? []"
            :actions="items"
          />
      </UCard>
    </FormOTComponent>

  </div>
</template>
