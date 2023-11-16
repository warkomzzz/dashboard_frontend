<script setup lang="ts">
import BaseButton from '~~/components/shared/BaseButton.vue';
import CardContainer from '~~/components/shared/CardContainer.vue'
import LabelComponent from '~~/components/shared/LabelComponent.vue'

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

const { workOrders } = useWorkOrder()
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
          <div class="col-span-1">
            <LabelComponent>
              <template #name>
                <span>Nombre</span>
              </template>
            </LabelComponent>
            <SharedInputComponent
              v-model="form.name"
              placeholder="Ingrese el nombre de la tarea"
              disabled
              class="w-full"
            />
          </div>
          <div class="col-span-2">
            <LabelComponent>
              <template #name>
                <span>Descripción</span>
              </template>
            </LabelComponent>
            <SharedInputComponent
              v-model="form.name"
              placeholder="Descripción de la tarea"
              disabled
              class="w-full"
            />
          </div>
          <div class="col-span-1">
            <LabelComponent>
              <template #name>
                <span>Orden de trabajo</span>
              </template>
            </LabelComponent>
            <el-select
              v-model="form.workOrderId"
              placeholder="Orden de Trabajo"
              class="w-full"
            >
              <el-option
                v-for="workOrder in workOrders"
                :key="workOrder._id"
                :label="workOrder.orderNumber"
                :value="workOrder._id"
              />
            </el-select>
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Técnico a cargo</span>
              </template>
            </LabelComponent>
            <el-select
              v-model="form.userId"
              placeholder="Seleccione al técnico a cargo"
              class="w-full"
            >
              <el-option
                v-for="user in client?.users"
                :key="user._id"
                :label="user.name"
                :value="user._id"
              />
            </el-select>
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Activo</span>
              </template>
            </LabelComponent>
            <el-select
              v-model="form.assetId"
              placeholder="Seleccione el activo"
              class="w-full"
            >
              <el-option
                v-for="asset in assets"
                :key="asset._id"
                :label="asset.name"
                :value="asset._id"
              />
            </el-select>
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Prioridad</span>
              </template>
            </LabelComponent>
            <el-select
              v-model="form.priority"
              placeholder="Seleccione el activo"
              class="w-full"
            >
              <el-option
                v-for="priority in PRIORITIES"
                :key="priority.value"
                :label="priority.label"
                :value="priority.value"
              />
            </el-select>
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Tipo</span>
              </template>
            </LabelComponent>
            <el-select
              v-model="form.type"
              placeholder="Seleccione el tipo de tarea"
              class="w-full"
            >
              <el-option
                v-for="type in TYPES"
                :key="type.value"
                :label="type.label"
                :value="type.value"
              />
            </el-select>
          </div>
          </div>
          <div class="flex justify-end m-2 mt-4">
            <BaseButton>
              <template #name>
                <span >Guardar</span>
              </template>
            </BaseButton>
          </div>
      </template>
    </CardContainer>
    <CardContainer>
      <template>
      </template>
    </CardContainer>
  </div>
</template>
