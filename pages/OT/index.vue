<script lang="ts" setup>
import { useRouter } from 'vue-router'
import type { WorkOrder } from '../../interfaces/workorder'
import { useWorkOrders } from '@/composables/useWorkOrders'
import { TableComponent } from '@/components/shared'

definePageMeta({
  middleware: ['auth', 'erp'],
  layout: 'layout-manage',
})

interface OrderWork {
  id: string
  orderNumber: string
  assignedTo: string
  assignedBy: string
  status: string
  createdAt: string
  updatedAt: string
}

const toast = useToast()
const router = useRouter()
const { workOrders, isLoading } = useWorkOrders()
const COLUMNS = [
  {
    label: 'Numero de Orden',
    key: 'orderNumber',
  },
  {
    label: 'Asignado a',
    key: 'assignedTo',
  },
  {
    label: 'Asignado por',
    key: 'assignedBy',
  },
  {
    label: 'Estado',
    key: 'status',
  },
  {
    label: 'Fecha de Creacion',
    key: 'createdAt',
  },
  {
    label: 'Fecha de Actualizacion',
    key: 'updatedAt',
  },
  {
    label: 'Acciones',
    key: 'actions',
  },
]

const workOrderArray = ref<OrderWork[]>()

watch(
  () => workOrders.value,
  () => {
    workOrderArray.value = workOrders.value?.map((workOrder) => {
      return {
        ...workOrder,
        createdAt: new Intl.DateTimeFormat('es-CL', {
          dateStyle: 'medium',
          timeStyle: 'medium',
        }).format(new Date(workOrder.createdAt)),
        updatedAt: new Intl.DateTimeFormat('es-CL', {
          dateStyle: 'medium',
          timeStyle: 'medium',
        }).format(new Date(workOrder.updatedAt)),
        assignedBy: workOrder.assignedBy?.name,
        assignedTo: workOrder.assignedTo?.name,
      }
    })
  },
  { immediate: true },
)

function items(row: WorkOrder) {
  return [
    [{
      label: 'Editar',
      icon: 'i-heroicons-pencil-square-20-solid',
      click: () => {
        toast.add({
          id: 'edit',
          title: 'Editar cliente',
          description: '¿Estás seguro de editar el cliente?',
          color: 'orange',
          timeout: 0,
          icon: 'i-heroicons-solid-exclamation-circle',
          actions: [
            {
              label: 'Editar',
              click: async () => {
                router.push(`/OT/${row.id}`)
              },
            },
            {
              label: 'Cancelar',
              click: () => {
                toast.remove('edit')
              },
            },
          ],
        })
      },
    }],
    /* [{
      label: 'Eliminar',
      icon: 'i-heroicons-trash-20-solid',
      click: () => {
        toast.add({
          id: 'delete',
          title: 'Eliminar cliente',
          description: '¿Estás seguro de eliminar al cliente?',
          color: 'orange',
          timeout: 0,
          icon: 'i-heroicons-solid-exclamation-circle',
          actions: [
            {
              label: 'Eliminar',
              click: async () => {
                await deleteWorkOrder(row.id)
              },
            },
            {
              label: 'Cancelar',
              click: () => {
                toast.remove('delete')
              },
            },
          ],
        })
      },
    }], */
  ]
}
</script>

<template>
  <div class="min-h-[calc(100vh-140px)] h-auto pb-4">
    <div v-if="isLoading" class="flex justify-center items-center w-full h-[300px]">
      <SharedLoaderComponent />
    </div>
    <div v-else>
      <div class="flex gap-2 justify-end">
        <UButton
          class="m-2"
          leading-icon="i-heroicons-document-plus-solid"
          color="gray"
          variant="solid"
          @click="router.push('/OT/registrar')"
        >
          Nueva Orden
        </UButton>
      </div>
      <UCard class="m-2">
        <template #header>
          Lista de Ordenes
        </template>
        <TableComponent
          :rows="workOrderArray ?? []"
          :columns="COLUMNS"
          :actions="items"
        />
      </UCard>
    </div>
  </div>
</template>
