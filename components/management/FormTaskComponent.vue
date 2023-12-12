<script setup lang="ts">
import { TaskPriority, TaskStatus, TaskType } from '@/interfaces/task'
import type { TaskForm } from '@/interfaces/task'
import {
  BaseButton,
  CardContainer,
  InputComponent,
  SelectComponent,
} from '~~/components/shared'

interface Props {
  task: TaskForm
  edit: boolean
}

interface Emits {
  (e: 'task', task: any): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()
const { $toast } = useNuxtApp()

const form = ref<TaskForm>(props.task)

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

async function createTask() {
  try {
    if (!form.value.name)
      throw new Error('Debe ingresar un nombre')
    if (!form.value.description)
      throw new Error('Debe ingresar una descripción')
    if (!form.value.workOrderId)
      throw new Error('Debe seleccionar una orden de trabajo')
    if (!form.value.userId)
      throw new Error('Debe seleccionar un técnico')
    if (!form.value.assetId)
      throw new Error('Debe seleccionar un activo')
    if (!form.value.status)
      throw new Error('Debe seleccionar un estado')
    if (!form.value.priority)
      throw new Error('Debe seleccionar una prioridad')
    if (!form.value.type)
      throw new Error('Debe seleccionar un tipo')
    if (!form.value.observation)
      throw new Error('Debe ingresar una observación')

    await addTasksMutate(form.value)
    form.value = {
      name: '',
      workOrderId: '',
      assetId: '',
      description: '',
      userId: '',
      status: TaskStatus.Open,
      priority: TaskPriority.Low,
      type: TaskType.Inspection,
      observation: '',
    }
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

async function updateTask() {
  try {
    if (!form.value.name)
      throw new Error('Debe ingresar un nombre')
    if (!form.value.description)
      throw new Error('Debe ingresar una descripción')
    if (!form.value.workOrderId)
      throw new Error('Debe seleccionar una orden de trabajo')
    if (!form.value.userId)
      throw new Error('Debe seleccionar un técnico')
    if (!form.value.assetId)
      throw new Error('Debe seleccionar un activo')
    if (!form.value.status)
      throw new Error('Debe seleccionar un estado')
    if (!form.value.priority)
      throw new Error('Debe seleccionar una prioridad')
    if (!form.value.type)
      throw new Error('Debe seleccionar un tipo')
    if (!form.value.observation)
      throw new Error('Debe ingresar una observación')
    await updateTaskMutate({ _id: props.task._id, ...form.value })
    emit('task', false)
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
</script>

<template>
  <div>
    <CardContainer :title="props.edit ? 'Editar tarea' : 'Agregar tarea'">
      <template #main>
        <div class="grid grid-cols-3 gap-2">
          <InputComponent
            id="name"
            v-model="form.name"
            placeholder="Ingrese el nombre de la tarea"
            label="Nombre"
            form-type="input"
            required
            type="text"
          />
          <InputComponent
            id="description"
            v-model="form.description"
            placeholder="Ingrese la descripción de la tarea"
            label="Descripción"
            form-type="input"
            required
            type="text"
            class="col-span-2"
          />

          <SelectComponent
            id="workOrderId"
            v-model="form.workOrderId"
            placeholder="Orden de Trabajo"
            label="Orden de Trabajo"
            prop="_id"
            name="orderNumber"
            :options="workOrders ?? []"
          />

          <SelectComponent
            id="userId"
            v-model="form.userId"
            :options="client?.users ?? []"
            prop="_id"
            name="name"
            placeholder="Técnico a cargo"
            label="Técnico a cargo"
          />

          <SelectComponent
            id="assetId"
            v-model="form.assetId"
            :options="assets ?? []"
            prop="_id"
            name="name"
            placeholder="Seleccione el activo"
            label="Activo"
          />

          <SelectComponent
            id="status"
            v-model="form.status"
            :options="STATUS"
            prop="value"
            name="label"
            placeholder="Seleccione el estado de la tarea"
            label="Estado"
          />

          <SelectComponent
            id="priority"
            v-model="form.priority"
            :options="PRIORITIES"
            prop="value"
            name="label"
            placeholder="Seleccione la prioridad de la tarea"
            label="Prioridad"
          />

          <SelectComponent
            id="type"
            v-model="form.type"
            :options="TYPES"
            prop="value"
            name="label"
            placeholder="Seleccione el tipo de tarea"
            label="Tipo"
          />

          <InputComponent
            id="observation"
            v-model="form.observation"
            placeholder="Ingrese la observación de la tarea"
            label="Observaciones"
            form-type="textarea"
            required
            type="text"
            class="col-span-3"
          />
        </div>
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
      </template>
    </CardContainer>
  </div>
</template>
