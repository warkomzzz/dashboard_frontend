<script setup lang="ts">
import {
  BaseButton,
  CardContainer,
  InputComponent,
  SelectComponent,
} from '~~/components/shared'
import { useWorkOrders } from '@/composables/useWorkOrders';
import type { WorkerCreate } from '@/interfaces/workorder';

definePageMeta({
  middleware: ['authentication'],
  layout: 'layout-manage',
})

const { client } = useClient()

interface OTForm {
  value: any
  orderNumber: string
  description: string
  assignedTo: string
  assignedBy: string
  status: string
  priority: string
  tasks?: [
    {
      _id: string
      name: string
      description: string
      status: string
      duration: string
    },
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

const STATUS = [
  { label: 'Abierto', value: 'open' },
  { label: 'En Progreso', value: 'in-progress' },
  { label: 'Cerrado', value: 'closed' },
]

const PRIOTITIES = [
  {
    label: 'Baja',
    value: 'Low',
  },
  {
    label: 'Media',
    value: 'Medium',
  },
  {
    label: 'Alta',
    value: 'High',
  },
  {
    label: 'Critico',
    value: 'Critical',
  },
]

const { addWorkOrderMutation } = useWorkOrders()

const getLastOrderNumber = async () => {
  const response: string = await $fetch(
    'http://localhost:3001/api/work-order/last-order-number',
  )
  const lastOrderNumber = +response.split('-')[1]
  form.value.orderNumber = `OT-${
    '0'.repeat(
      lastOrderNumber < 10
        ? 4
        : lastOrderNumber < 100
          ? 3
          : lastOrderNumber < 1000
            ? 2
            : lastOrderNumber
              ? 1
              : 0,
    ) +
    (lastOrderNumber + 1)
  }`
}

onMounted(async () => {
  await getLastOrderNumber()
})

const saveWorkOrder = async () => {
  await addWorkOrderMutation(form.value)
  form.value = {
    orderNumber: '',
    description: '',
    assignedTo: '',
    assignedBy: '',
    status: '',
    priority: '',
    value: undefined,
  }
  await getLastOrderNumber()

}
</script>

<template>
  <div class="min-h-[calc(100vh-170px)] h-auto pb-4 m-4 flex flex-col gap-4">
    <CardContainer title="Agregar Orden de Trabajo">
      <template #main>
        <section class="grid grid-cols-3 gap-4 py-4">
          <InputComponent
            v-model="form.orderNumber"
            placeholder="Numero de Orden"
            id="orderNumber"
            label="Numero de Orden"
            form-type="input"
            type="text"
            disabled
            :required="true"
          />
          <InputComponent
            v-model="form.description"
            placeholder="Descripción"
            id="description"
            label="Descripción"
            form-type="input"
            type="text"
            :required="true"
          />
          <SelectComponent
            v-model="form.assignedTo"
            placeholder="Asignado a"
            id="assignTo"
            label="Asignado a"
            :required="true"
            :options="client?.users ?? []"
            prop="_id"
            name="name"
          />

          <SelectComponent
            v-model="form.assignedBy"
            placeholder="Asignado por"
            id="assignBy"
            label="Asignado por"
            :required="true"
            :options="client?.users ?? []"
            prop="_id"
            name="name"
          />

          <SelectComponent
            v-model="form.status"
            placeholder="Estado"
            id="status"
            label="Estado"
            :options="STATUS"
            prop="value"
            name="label"
          />

          <SelectComponent
            v-model="form.priority"
            placeholder="Prioridad"
            label="Prioridad"
            id="priority"
            :options="PRIOTITIES"
            prop="value"
            name="label"
          />
        </section>
        <div class="flex gap-2 justify-end">
          <BaseButton color="blue" @click="saveWorkOrder()">
            <template #name>
              <span>Guardar</span>
            </template>
          </BaseButton>
          <BaseButton @click="$router.push('/OT')">
            <template #name>
              <span>Cancelar</span>
            </template>
          </BaseButton>
        </div>
      </template>
    </CardContainer>
  </div>
</template>
