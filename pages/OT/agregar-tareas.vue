<script setup lang="ts">
import { TaskForm, TaskStatus, TaskPriority, TaskType } from '@/interfaces/task'
import {
  BaseButton,
  CardContainer,
  InputComponent,
  SelectComponent,
} from '~~/components/shared'

definePageMeta({
  middleware: ['authentication', 'erp'],
  layout: 'layout-manage',
})

const form = ref<TaskForm>({
  name: '',
  workOrderId: '',
  assetId: '',
  description: '',
  userId: '',
  status: TaskStatus.Open,
  priority: TaskPriority.Low,
  type: TaskType.Inspection,
})

const { workOrders } = useWorkOrders()
const { assets } = useAssets()
const { client } = useClient()
const { addTasksMutate } = useTasks()

const STATUS = [
  { label: 'Abierta', value: TaskStatus.Open },
  { label: 'En progreso', value: TaskStatus.InProgress },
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

const createTask = async () => {
  try {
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
    }
  } catch (error) {
    console.log(error)
  }
}

</script>

<template>
  <div>
    <CardContainer title="Agregar tarea">
      <template #main>
        <div class="grid grid-cols-3 gap-2">
          <InputComponent
            v-model="form.name"
            placeholder="Ingrese el nombre de la tarea"
            id="name"
            label="Nombre"
            form-type="input"
            required
            type="text"
          />
          <InputComponent
            v-model="form.description"
            placeholder="Ingrese la descripción de la tarea"
            id="description"
            label="Descripción"
            form-type="input"
            required
            type="text"
            class="col-span-2"
          />

          <SelectComponent
            v-model="form.workOrderId"
            placeholder="Orden de Trabajo"
            id="workOrderId"
            label="Orden de Trabajo"
            prop="_id"
            name="orderNumber"
            :options="workOrders"
          />

          <SelectComponent
            :options="client?.users ?? []"
            prop="_id"
            name="name"
            v-model="form.userId"
            placeholder="Técnico a cargo"
            id="userId"
            label="Técnico a cargo"
          />

          <SelectComponent
            :options="assets"
            prop="_id"
            name="name"
            v-model="form.assetId"
            placeholder="Seleccione el activo"
            id="assetId"
            label="Activo"
          />

          <SelectComponent
            :options="STATUS"
            prop="value"
            name="label"
            v-model="form.status"
            placeholder="Seleccione el estado de la tarea"
            id="status"
            label="Estado"
          />

          <SelectComponent
            :options="PRIORITIES"
            prop="value"
            name="label"
            v-model="form.priority"
            placeholder="Seleccione la prioridad de la tarea"
            id="priority"
            label="Prioridad"
          />

          <SelectComponent
            :options="TYPES"
            prop="value"
            name="label"
            v-model="form.type"
            placeholder="Seleccione el tipo de tarea"
            id="type"
            label="Tipo"
          />
        </div>
        <div class="flex justify-end m-2 mt-4">
          <BaseButton @click="createTask()">
            <template #name>
              <span>Guardar</span>
            </template>
          </BaseButton>
        </div>
      </template>
    </CardContainer>
  </div>
</template>
