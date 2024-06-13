<script setup lang="ts">
import type { FormError } from '@nuxt/ui/dist/runtime/types'
import type { WorkOrderForm } from '@/interfaces/workorder'

interface Props {
  workOrder: WorkOrderForm
  edit: boolean
  id?: string
}

interface Emits {
  (e: 'workOrder', workOrder: any): void
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()
const toast = useToast()

const form = ref(props.workOrder)
const OTState = reactive<WorkOrderForm>(props.workOrder)

const STATUS = [
  { label: 'Abierto', value: 'Abierto' },
  { label: 'En Progreso', value: 'En progreso' },
  { label: 'Cerrado', value: 'Cerrado' },
]

const { client } = useClient()
const { token } = useAuth()

const { addWorkOrderMutation } = useWorkOrders()

function validate(state: WorkOrderForm): FormError[] {
  const errors: FormError[] = []
  if (!state.orderNumber)
    errors.push({ path: 'orderNumber', message: 'Debe ingresar un numero de orden' })
  if (!state.description)
    errors.push({ path: 'description', message: 'Debe ingresar una descripción' })
  if (!state.assignedTo)
    errors.push({ path: 'assignedTo', message: 'Debe seleccionar un usuario' })
  if (!state.assignedBy)
    errors.push({ path: 'assignedBy', message: 'Debe seleccionar un usuario' })
  if (!state.status)
    errors.push({ path: 'status', message: 'Debe seleccionar un estado' })
  return errors
}

async function saveWorkOrder() {
  try {
    await addWorkOrderMutation(OTState)
    toast.add({
      title: 'Orden de trabajo agregada',
      description: 'La orden de trabajo ha sido agregada correctamente',
      icon: 'i-heroicons-information-circle',
      color: 'green',
    })
    await getLastOrderNumber()
    OTState.description = ''
    OTState.assignedTo = ''
    OTState.assignedBy = ''
    OTState.status = ''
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

async function getLastOrderNumber() {
  const response: {
    id: string
    orderNumber: string
  } = await $fetch(
    `${config.BASE_URL_API}/work-order/order/last-order-number`,
    {
      headers: {
        Authorization: token.value!,
      },
    },
  )
  if (!response.orderNumber)
    return (OTState.orderNumber = 'OT-00001')
  const lastOrderNumber = +response.orderNumber.split('-')[1]
  OTState.orderNumber = `OT-${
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
  if (props.edit) {
    return (
      (OTState.orderNumber = props.workOrder.orderNumber),
      (OTState.description = props.workOrder.description),
      (OTState.assignedTo = props.workOrder.assignedTo),
      (OTState.assignedBy = props.workOrder.assignedBy),
      (OTState.status = props.workOrder.status)
    )
  }

  await getLastOrderNumber()
})
</script>

<template>
  <div class="min-h-[calc(100vh-170px)] h-auto pb-4 m-4 flex flex-col gap-4">
    <UCard>
      <template #header>
        <h2 class="text-2xl font-bold dark:text-whiteContent text-grayColor">
          Agregar Orden de Trabajo
        </h2>
      </template>
      <UForm ref="form" :state="OTState" :validate="validate" class="grid grid-cols-3 gap-4 py-4" @submit="props.edit ? emits('workOrder', OTState) : saveWorkOrder()">
        <UFormGroup label="Numero de Orden" name="username" required>
          <UInput
            v-model="OTState.orderNumber"
            placeholder="Numero de Orden"
            disabled
            required
          />
        </UFormGroup>
        <UFormGroup label="Descipción" name="description" required>
          <UInput
            v-model="OTState.description"
            placeholder="Descripción"
            required
          />
        </UFormGroup>
        <UFormGroup label="Asignado a" name="assignedTo" required>
          <USelect
            v-model="OTState.assignedTo"
            placeholder="Asignado a"
            :options="client?.users ?? []"
            value-attribute="id"
            option-attribute="name"
            required
          />
        </UFormGroup>
        <UFormGroup label="Asignado por" name="assignedBy" required>
          <USelect
            v-model="OTState.assignedBy"
            placeholder="Asignado por"
            :options="client?.users ?? []"
            value-attribute="id"
            option-attribute="name"
            required
          />
        </UFormGroup>
        <UFormGroup label="Estado" name="status" required>
          <USelect
            v-model="OTState.status"
            placeholder="Estado"
            :options="STATUS"
            value-attribute="value"
            option-attribute="label"
            required
          />
        </UFormGroup>
        <UFormGroup class="col-span-3 mx-auto gap-2">
          <UButton
            v-if="props.edit"
            color="blue"
            variants="solid"
            type="submit"
          >
            Actualizar
          </UButton>
          <UButton
            v-if="!props.edit"
            color="blue"
            variants="solid"
            type="submit"
          >
            Guardar
          </UButton>
          <UButton class="ml-1" @click="$router.push('/OT')">
            Cancelar
          </UButton>
        </UFormGroup>
      </UForm>
    </UCard>
    <slot />
  </div>
</template>
