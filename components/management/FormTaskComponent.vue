<script setup lang="ts">
import { TaskPriority, TaskStatus, TaskType } from '@/interfaces/task'
import type { TaskForm } from '@/interfaces/task'
import type { FormError } from '@nuxt/ui/dist/runtime/types';
import {
  BaseButton,
} from '~~/components/shared'

interface Props {
  task: TaskForm
  edit: boolean
}

interface Emits {
  (e: 'task', task: any): void
}

const toast = useToast()
const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const form = ref('')
const taskState = reactive<TaskForm>(props.task)

const { workOrders } = useWorkOrders()
const { assets } = useAssets()
const { client } = useClient()
const { addTasksMutate, updateTaskMutate } = useTasks()

const STATUS = [
  { label: 'Abierta', value: TaskStatus.Open },
  { label: 'En progreso', value: TaskStatus.InProgress },
  { label: 'Pausada', value: TaskStatus.Paused },
  { label: 'Cerrada', value: TaskStatus.Closed },
]

const PRIORITIES = [
  { label: 'Baja', value: TaskPriority.Low },
  { label: 'Media', value: TaskPriority.Medium },
  { label: 'Alta', value: TaskPriority.High },
  { label: 'Critica', value: TaskPriority.Critic },
]

const TYPES = [
  { label: 'Inspección', value: TaskType.Inspection },
  { label: 'Mantenimiento', value: TaskType.Maintenance },
  { label: 'Reparación', value: TaskType.Repair },
  { label: 'Instalación', value: TaskType.Installation },
]

function validate(state: TaskForm): FormError[] {
  const errors: FormError[] = []
  if (!state.name) errors.push({ path: 'name', message: 'Debe ingresar un nombre' })
  if (!state.description) errors.push({ path: 'description', message: 'Debe ingresar una descripción' })
  if (!state.workOrderId) errors.push({ path: 'workOrderId', message: 'Debe seleccionar una orden de trabajo' })
  if (!state.userId) errors.push({ path: 'userId', message: 'Debe seleccionar un técnico' })
  if (!state.assetId) errors.push({ path: 'assetId', message: 'Debe seleccionar un activo' })
  if (!state.status) errors.push({ path: 'status', message: 'Debe seleccionar un estado' })
  if (!state.priority) errors.push({ path: 'priority', message: 'Debe seleccionar una prioridad' })
  if (!state.type) errors.push({ path: 'type', message: 'Debe seleccionar un tipo' })
  if (!state.observation) errors.push({ path: 'observation', message: 'Debe ingresar una observación' })
  return errors

}

async function createTask() {
  try {

    await addTasksMutate(taskState)
    toast.add({
      title: 'Tarea agregada',
      description: 'La tarea ha sido agregada correctamente',
      icon: 'i-heroicons-information-circle',
      color: 'green',
    })
    taskState.name = ''
    taskState.description = ''
    taskState.workOrderId = ''
    taskState.userId = ''
    taskState.assetId = ''
    taskState.status = ''
    taskState.priority = ''
    taskState.type = ''
    taskState.observation = ''
  }
  catch (error: any) {
    toast.add({
      title: 'Error',
      description: error.message,
      icon: 'i-heroicons-information-circle',
      color: 'red',
    })
    console.log(error)
  }
}

async function updateTask() {
  try {
    await updateTaskMutate({ id: props.task.id as string, data: taskState })
    emit('task', false)
  }
  catch (error: any) {
    console.log(error)
  }
}
</script>

<template>
  <div>
    <UCard >
      <template #header>
        <h2 class="text-2xl font-bold dark:text-whiteContent text-grayColor">{{ props.edit ? 'Editar tarea' : 'Agregar tarea' }}</h2>
      </template>

        <UForm ref="form" :validate="validate" :state="taskState" class="grid grid-cols-3 gap-2" @submit="props.edit ? updateTask() : createTask()">
          <UFormGroup label="Nombre" name="name" required>
            <UInput
              v-model="taskState.name"
              placeholder="Nombre de la tarea"
              required
            />
          </UFormGroup>
          <UFormGroup label="Descripción" name="description" required>
            <UInput
              v-model="taskState.description"
              placeholder="Descripción"
              required
            />
          </UFormGroup>

          <UFormGroup label="Orden de Trabajo" name="orderNumber">
            <USelect
              v-model="taskState.workOrderId"
              placeholder="Orden de Trabajo"
              :options="workOrders ?? []"
              value-attribute="id"
              option-attribute="orderNumber"
            />
          </UFormGroup>

          <UFormGroup label="Técnico a cargo" name="userId">
            <USelect
              v-model="taskState.userId"
              placeholder="Técnico a cargo"
              :options="client?.users ?? []"
              value-attribute="id"
              option-attribute="name"
            />
          </UFormGroup>

          <UFormGroup label="Activo" name="assetId">
            <USelect
              v-model="taskState.assetId"
              placeholder="Activo"
              :options="assets ?? []"
              value-attribute="id"
              option-attribute="name"
            />
          </UFormGroup>

          <UFormGroup label="Estado" name="status" required>
            <USelect
              v-model="taskState.status"
              placeholder="Estado"
              :options="STATUS"
              value-attribute="value"
              option-attribute="label"
              required
            />
          </UFormGroup>

          <UFormGroup label="Prioridad" name="priority" required>
            <USelect
              v-model="taskState.priority"
              placeholder="Prioridad"
              :options="PRIORITIES"
              value-attribute="value"
              option-attribute="label"
              required
            />
          </UFormGroup>

          <UFormGroup label="Tipo" name="type" required>
            <USelect
              v-model="taskState.type"
              placeholder="Tipo"
              :options="TYPES"
              value-attribute="value"
              option-attribute="label"
              required
            />
          </UFormGroup>

          <UFormGroup label="Observaciones" name="observation" required class="col-span-3">
            <UTextarea
              v-model="taskState.observation"
              placeholder="Observaciones"
              required
            />
          </UFormGroup>
        </UForm>
        <div class="flex justify-end m-2 mt-4">
          <BaseButton v-if="!props.edit" @click="createTask()">
            <template #name>
              <span>Guardar</span>
            </template>
          </BaseButton>
          <BaseButton v-if="props.edit" @click="updateTask()">
            <template #name>
              <span>Actualizar</span>
            </template>
          </BaseButton>
        </div>

    </UCard>
  </div>
</template>
