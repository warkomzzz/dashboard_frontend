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
{ label: 'Abierto', value: 'Abierto' },
  { label: 'En Progreso', value: 'En progreso' },
  { label: 'Cerrado', value: 'Cerrado' },
]


const { client } = useClient()
const { user } = useAuth()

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
  const response: {
    _id: string
    orderNumber: string
  } = await $fetch(
    `${config.BASE_URL_API}/work-order/order/last-order-number`, {
      headers: {
        Authorization: `Bearer ${user.value?.token}`
      }
    }
  )
  const lastOrderNumber = +response.orderNumber.split('-')[1]
  if (!response.orderNumber) return (form.value.orderNumber = 'OT-0001')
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
        </section>
        <div class="flex gap-2 justify-end">
          <BaseButton
            v-if="props.edit"
            color="blue"
            @click="emits('workOrder', form)"
          >
            <template #name>
              <span>Actualizar</span>
            </template>
          </BaseButton>
          <BaseButton v-if="!props.edit" color="blue" @click="saveWorkOrder()">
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
    <slot />
  </div>
</template>
