<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { IconPlus } from '@tabler/icons-vue'
import { useWorkOrders } from '@/composables/useWorkOrders'
import { BaseButton, CardContainer, TableComponent } from '@/components/shared'

definePageMeta({
  middleware: ['authentication', 'erp'],
  layout: 'layout-manage',
})

interface OrderWork {
  _id: string
  orderNumber: string
  assignedTo: string
  assignedBy: string
  status: string
  createdAt: string
  updatedAt: string
}

const router = useRouter()
const { workOrders, isLoading } = useWorkOrders()

const headers = [
  'Numero de Orden',
  'Asignado a',
  'Asignado por',
  'Estado',
  'Fecha de Creacion',
  'Fecha de Actualizacion',
]

const keys = [
  'orderNumber',
  'assignedTo',
  'assignedBy',
  'status',
  'createdAt',
  'updatedAt',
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
</script>

<template>
  <div class="min-h-[calc(100vh-140px)] h-auto pb-4">
    <div v-if="isLoading" class="flex justify-center items-center w-full h-[300px]">
      <SharedLoaderComponent />
    </div>
    <div v-else>
      <div class="flex gap-2 justify-end">
        <BaseButton
          class="mr-4 my-4 py-1 px-3 flex items-center"
          @click="$router.push('/OT/registrar')"
        >
          <template #name>
            <IconPlus class="w-6 h-6" />
            <span class="ml-2">Nueva Orden</span>
          </template>
        </BaseButton>
      </div>
      <CardContainer class="m-2" title="Lista de Ordenes">
        <template #main>
          <TableComponent
            :columns="headers"
            :data="workOrderArray ?? []"
            :keys="keys"
            :pagination="true"
          >
            <template #th>
              <th>Acción</th>
            </template>
            <template #td="{ data }">
              <td>
                <BaseButton @click="router.push(`/OT/${data._id}`)">
                  <template #name>
                    Editar
                  </template>
                </BaseButton>
              </td>
            </template>
          </TableComponent>
        </template>
      </CardContainer>
    </div>
  </div>
</template>
