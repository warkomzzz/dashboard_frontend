<script lang="ts" setup>
import { useRouter } from 'vue-router';
import { IconArrowBack, IconPlus } from '@tabler/icons-vue';
import { useWorkOrder } from '../../composables/useWorkOrder';
import CardContainer from '../../components/shared/CardContainer.vue';
import BaseButton from '@/components/shared/BaseButton.vue';

definePageMeta({
  middleware: ['authentication'],
});

const router = useRouter();
const { workOrders, isLoading } = useWorkOrder();

const COLUMNS = [
  {
    prop: 'orderNumber',
    label: 'Numero de Orden',
  },
  {
    prop: 'title',
    label: 'Titulo',
  },
  {
    prop: 'assignedTo',
    label: 'Asignado a',
  },
  {
    prop: 'assignedBy',
    label: 'Asignado por',
  },
  {
    prop: 'status',
    label: 'Estado',
  },
  {
    prop: 'priority',
    label: 'Prioridad',
  },
  {
    prop: 'createdAt',
    label: 'Fecha de Creacion',
  },
  {
    prop: 'updatedAt',
    label: 'Fecha de Actualizacion',
  },
]
</script>

<template>
  <div class="min-h-[calc(100vh-154px)] h-auto pb-4">
    <div class="flex gap-2 justify-between">
      <BaseButton
        class="ml-4 my-4 py-1 px-3 flex items-center"
        color="blue"
        @click="$router.back()"
      >
        <template #name>
          <IconArrowBack class="w-6 h-6" />
          <span class="ml-2">Volver</span>
        </template>
      </BaseButton>

      <BaseButton
        class="mr-4 my-4 py-1 px-3 flex items-center"
        color="green"
        @click="$router.push('/OT/registrar')"
      >
        <template #name>
          <IconPlus class="w-6 h-6" />
          <span class="ml-2">Nueva Orden</span>
        </template>
      </BaseButton>
    </div>
    <CardContainer class="m-5" title="Lista de Ordenes">
      <template #main>
        <el-table :data="workOrders">
          <el-table-column
            v-for="column in COLUMNS"
            :key="column.prop"
            :prop="column.prop"
            :label="column.label"
            />
          <el-table-column label="Acciones">
            <template #default="{ row }">
              <BaseButton @click="router.push(`/OT/${row._id}`)">
                <template #name>
                  Editar
                </template>
              </BaseButton>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </CardContainer>
  </div>
</template>
