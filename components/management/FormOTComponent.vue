<script setup lang="ts">
import {
  CardContainer,
  InputComponent,
  SelectComponent,
  BaseButton,
} from '@/components/shared'

interface Props {
  workOrder: any
  edit: boolean
  id?: string
}

interface Emits {
  (e: 'workOrder', workOrder: any): void
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const form = ref(props.workOrder)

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

const { client } = useClient()

const { addWorkOrderMutation } = useWorkOrders()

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
  if (props.edit) {
    return (form.value = props.workOrder)
  }
  await getLastOrderNumber()
})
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
          <BaseButton
            v-if="props.edit"
            color="blue"
            :disabled="!form.category ? true : false"
            @click="emits('workOrder', form)"
          >
            <template #name>
              <span>Actualizar</span>
            </template>
          </BaseButton>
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
