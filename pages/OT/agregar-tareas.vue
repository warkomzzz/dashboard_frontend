<script setup lang="ts">
import {
  BaseButton,
  CardContainer,
  InputComponent,
  SelectComponent,
} from '~~/components/shared'

definePageMeta({
  middleware: ['authentication'],
  layout: 'layout-manage',
})

enum Priority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Critic = 'Critic',
}

enum Type {
  Inspection = 'Inspection',
  Maintenance = 'Maintenance',
  Repair = 'Repair',
  Installation = 'Installation',
}

interface TForm {
  name: string
  workOrderId: string
  assetId: string
  description: string
  userId: string
  status: string
  priority: Priority
  type: string
}

const form = ref<TForm>({
  name: '',
  workOrderId: '',
  assetId: '',
  description: '',
  userId: '',
  status: '',
  priority: Priority.Low,
  type: '',
})

const { workOrders } = useWorkOrders()
const { assets } = useAssets()
const { client } = useClient()
const { addTasksMutate } = useTasks()

const PRIORITIES = [
  { label: 'Baja', value: Priority.Low },
  { label: 'Media', value: Priority.Medium },
  { label: 'Alta', value: Priority.High },
  { label: 'Critica', value: Priority.Critic },
]

const TYPES = [
  { label: 'Inspección', value: Type.Inspection },
  { label: 'Mantenimiento', value: Type.Maintenance },
  { label: 'Reparación', value: Type.Repair },
  { label: 'Instalación', value: Type.Installation },
]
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
          <BaseButton>
            <template #name>
              <span>Guardar</span>
            </template>
          </BaseButton>
        </div>
      </template>
    </CardContainer>
    <CardContainer>
      <template> </template>
    </CardContainer>
  </div>
</template>
