<script setup lang="ts">
import { IconSchemaOff, IconTrash } from '@tabler/icons-vue'
import { useRouter } from 'vue-router'
import type { TaskForm } from '../../interfaces/task'
import type { WorkOrder } from '../../interfaces/workorder'
import { BaseButton, CardContainer, TableComponent } from '~~/components/shared'
import FormOTComponent from '~~/components/management/FormOTComponent.vue'
import ModalComponent from '~~/components/shared/ModalComponent.vue'
import FormTaskComponent from '~~/components/management/FormTaskComponent.vue'
import DialogComponent from '~~/components/shared/DialogComponent.vue'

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
  observation?: string
  type: string
  createdAt: string
  updatedAt: string
}

const route = useRouter()
const isActive = ref<boolean>(false)
const { $toast } = useNuxtApp()

const { workOrder, updateWorkOrderMutation } = useWorkOrder(route.currentRoute.value.params.id as string)
const { tasksByOrder, deleteTaskMutate } = useTask(route.currentRoute.value.params.id as string)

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

const isOpen = ref(false)
const taskId = ref<string>()

function closeModal() {
  isOpen.value = false
}

function openModal() {
  isOpen.value = true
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
      form.value.assignedBy = value.assignedBy?._id
      form.value.assignedTo = value.assignedTo?._id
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

function findTask(id: string) {
  const task = tasksByOrder.value?.find(task => task._id === id)
  formTask.value = {
    ...task,
    workOrderId: task?.workOrderId?._id,
    assetId: task?.assetId?._id,
    userId: task?.userId?._id,
  }
}

async function updateWorkOrder(workOrder: WorkOrder) {
  try {
    if (!form.value.orderNumber)
      throw new Error('Debe ingresar un numero de orden')
    if (!form.value.description)
      throw new Error('Debe ingresar una descripción')
    if (!form.value.assignedTo)
      throw new Error('Debe seleccionar un usuario')
    if (!form.value.assignedBy)
      throw new Error('Debe seleccionar un usuario')
    if (!form.value.status)
      throw new Error('Debe seleccionar un estado')
    await updateWorkOrderMutation(workOrder)
    $toast({
      text: 'Orden de trabajo actualizada correctamente',
      duration: 3000,
      gravity: 'top',
      position: 'center',
      close: true,
      style: {
        background: 'linear-gradient(to right, #00b09b, #96c93d)',
        borderRadius: '8px',
      },
    })
    route.push('/OT')
  }
  catch (error: any) {
    $toast({
      text: error.message,
      duration: 3000,
      gravity: 'top',
      position: 'center',
      close: true,
      style: {
        borderRadius: '10px',
        background: 'linear-gradient(to right, #ff5f6d, #ffc371',
      },
      stopOnFocus: true,
    })
  }
}

function deleteTask(id: string) {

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
              <td class="flex items-center mt-2 gap-2">
                <BaseButton
                  @click="findTask(data._id);
                          isOpen = true
                  "
                >
                  <template #name>
                    Editar
                  </template>
                </BaseButton>
                <BaseButton
                  @click="taskId = data._id;
                          isActive = true"
                >
                  <template #name>
                    <IconTrash class="w-4 h-4" />
                  </template>
                </BaseButton>
              </td>
            </template>
          </TableComponent>
        </template>
      </CardContainer>
    </FormOTComponent>
    <ModalComponent :is-open="isOpen" :close-modal="closeModal">
      <template #main>
        <FormTaskComponent :task="formTask" :edit="true" />
      </template>
    </ModalComponent>
    <DialogComponent
      title="Advertencia"
      message="¿Está seguro de eliminar esta tarea?"
      :is-open="isActive"
      @update:is-open="isActive = false"
    >
      <template #button>
        <BaseButton color="blue" @click="deleteTaskMutate(taskId!); isActive = false">
          <template #name>
            Eliminar tarea
          </template>
        </BaseButton>
        <BaseButton class="text-primary" @click="isActive = false">
          <template #name>
            Cancelar
          </template>
        </BaseButton>
      </template>
    </DialogComponent>
  </div>
</template>
