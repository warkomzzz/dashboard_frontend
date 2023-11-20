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

const { assets } = useAssets()

interface OTForm {
  value: any
  orderNumber: string
  description: string
  assignTo: string
  assignBy: string
  status: string
  type: string
  duration: string
  priority: string
  assets: [{ _id: string; name: string }]
  tasks: [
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
  assignTo: '',
  assignBy: '',
  status: '',
  type: '',
  duration: '',
  priority: '',
  assets: [{ _id: '', name: '' }],
  tasks: [{ _id: '', name: '', description: '', status: '', duration: '' }],
  value: undefined,
})

const TYPE_OT = [
  { label: 'Preventivo', value: 'preventive' },
  { label: 'Correctivo', value: 'corrective' },
  { label: 'Emergencia', value: 'emergency' },
  { label: 'Mantenimiento', value: 'maintenance' },
]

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
          <div>
            <LabelComponent>
              <template #name>
                <span>Numero de Orden</span>
              </template>
            </LabelComponent>
            <InputComponent
              v-model="form.orderNumber"
              placeholder="Numero de Orden"
              disabled
              class="w-full"
            />
          </div>
          <div class="w-full">
            <LabelComponent>
              <template #name>
                <span>Descripción</span>
              </template>
            </LabelComponent>
            <InputComponent
              v-model="form.description"
              placeholder="Descripción"
              class="w-full"
            />
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Asignado a</span>
              </template>
            </LabelComponent>
            <el-select
              v-model="form.assignTo"
              placeholder="Asignado a"
              class="w-full"
            />
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Estado</span>
              </template>
            </LabelComponent>
            <el-select
              v-model="form.status"
              placeholder="Estado"
              class="w-full"
            />
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Prioridad</span>
              </template>
            </LabelComponent>
            <el-select
              v-model="form.priority"
              placeholder="Prioridad"
              class="w-full"
            />
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Activo</span>
              </template>
            </LabelComponent>
            <el-select v-model="form.assets" class="w-full">
              <el-option
                v-for="item in assets"
                :key="item._id"
                :label="item.name"
                :value="item._id"
              />
            </el-select>
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Tipo</span>
              </template>
            </LabelComponent>
            <el-select v-model="form.type" class="w-full">
              <el-option
                v-for="item in TYPE_OT"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          <div>
            <LabelComponent>
              <template #name>
                <span>Duración</span>
              </template>
            </LabelComponent>
            <InputComponent
              v-model="form.duration"
              placeholder="Duración"
              class="w-full"
            />
          </div>
        </section>
        <div class="flex gap-2 justify-end">
          <BaseButton color="blue">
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
