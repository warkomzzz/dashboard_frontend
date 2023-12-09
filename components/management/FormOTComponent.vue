<script setup lang="ts">
import {
  BaseButton,
  CardContainer,
  InputComponent,
  SelectComponent,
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

const { $toast } = useNuxtApp()

const STATUS = [
  { label: 'Abierto', value: 'Abierto' },
  { label: 'En Progreso', value: 'En progreso' },
  { label: 'Cerrado', value: 'Cerrado' },
]

const { client } = useClient()
const { user } = useAuth()

const { addWorkOrderMutation } = useWorkOrders()

async function saveWorkOrder() {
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
    if (!form.value.priority)
      throw new Error('Debe seleccionar una prioridad')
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

async function getLastOrderNumber() {
  const response: {
    _id: string
    orderNumber: string
  } = await $fetch(
    `${config.BASE_URL_API}/work-order/order/last-order-number`,
    {
      headers: {
        Authorization: `Bearer ${user.value?.token}`,
      },
    },
  )
  if (!response.orderNumber)
    return (form.value.orderNumber = 'OT-0001')
  const lastOrderNumber = +response.orderNumber.split('-')[1]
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
    )
    + (lastOrderNumber + 1)
  }`
}

onMounted(async () => {
  if (props.edit)
    return (form.value = props.workOrder)

  await getLastOrderNumber()
})
</script>

<template>
  <div class="min-h-[calc(100vh-170px)] h-auto pb-4 m-4 flex flex-col gap-4">
    <CardContainer title="Agregar Orden de Trabajo">
      <template #main>
        <section class="grid grid-cols-3 gap-4 py-4">
          <InputComponent
            id="orderNumber"
            v-model="form.orderNumber"
            placeholder="Numero de Orden"
            label="Numero de Orden"
            form-type="input"
            type="text"
            disabled
            :required="true"
          />
          <InputComponent
            id="description"
            v-model="form.description"
            placeholder="Descripción"
            label="Descripción"
            form-type="input"
            type="text"
            :required="true"
          />
          <SelectComponent
            id="assignTo"
            v-model="form.assignedTo"
            placeholder="Asignado a"
            label="Asignado a"
            :required="true"
            :options="client?.users ?? []"
            prop="_id"
            name="name"
          />

          <SelectComponent
            id="assignBy"
            v-model="form.assignedBy"
            placeholder="Asignado por"
            label="Asignado por"
            :required="true"
            :options="client?.users ?? []"
            prop="_id"
            name="name"
          />

          <SelectComponent
            id="status"
            v-model="form.status"
            placeholder="Estado"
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
