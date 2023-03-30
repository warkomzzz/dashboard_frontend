<template>
  <div>
    <section
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4 mb-4"
    >
      <h1>Agregar Dispositivos</h1>
      <div class="flex flex-wrap gap-2 mt-4">
        <div class="w-1/4">
          <BaseSelect :data="clients" title="Empresa" />
        </div>
        <div class="w-1/4">
          <BaseSelect :data="people" title="Planta" />
        </div>
        <div class="w-1/4">
          <label for="" class="text-gray-700 font-medium text-sm"
            >Nombre de Dispositivo</label
          >
          <BaseInput size="" placeholder="Nombre de dispositivo" />
        </div>
        <div class="w-1/4">
          <label for="" class="text-gray-700 font-medium text-sm"
            >Id de Dipositivo</label
          >
          <BaseInput size="" placeholder="Id de dispositivo" />
        </div>
        <div class="w-1/4">
          <BaseSelect :data="templates" title="Template" />
        </div>
      </div>
      <div class="flex justify-end">
        <BaseButton>
          <template #name>
            <div class="flex items-center">
              <IconPlus class="w-5 h-5" />
              <span class="ml-2 text-xs">Nuevo Dispositivo</span>
            </div>
          </template>
        </BaseButton>
      </div>
    </section>
    <div>
      <Card title="Lista de Clientes">
        <template #main>
          <table
    class="items-center w-full mb-0 align-top border-gray-200 text-slate-500 mt-4"
  >
    <thead class="align-bottom">
      <tr>
        <th
          v-for="(header, index) in headers"
          :key="index"
          class="px-6 py-3 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
        >
          {{ header }}
        </th>
        <th
          class="px-6 py-3 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
        >
          Acción
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in devices" :key="index">
          <td
            v-for="(column, idx) in columns"
            :key="idx"
            class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
          >
            <div class="flex px-2 py-1">
              <h6 class="mb-0 leading-normal text-sm">
                {{ item[column] }}
              </h6>
            </div>
          </td>
          <td
            class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
          >
          <IconDatabase size="30px" class=" inline-table" />
              <BaseSwitch class=" align-middle mr-1" />
              <BaseButton class="p-1 mr-1">
                <template #name>
                  <IconEdit class="w-5 h-5" />
                </template>
              </BaseButton>
              <BaseButton class="p-1">
                <template #name>
                  <IconTrash class="w-5 h-5" />
                </template>
              </BaseButton>
          </td>
      </tr>
    </tbody>
  </table>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { IconPlus, IconTrash, IconEdit, IconDatabase } from '@tabler/icons-vue'
import BaseTable from '~~/components/BaseTable.vue'
import { useDevicesStore } from '@/store/devices'
import { useTemplateStore } from '@/store/templates'
import { useClientsStore } from '@/store/clients'

definePageMeta({
  title: 'Dispositivos',
  description: 'Dispositivos page',
  middleware: ['authentication']
})
const deviceStore = useDevicesStore()
const devices = deviceStore.devices

const templates = ref([{ name: 'Seleccione un template', id: '' },
  ...useTemplateStore().templates
])
const clients = ref([
  { name: 'Seleccione un cliente', id: '' },
  ...useClientsStore().clients
])

const people = [
  { name: 'Wade Cooper' },
  { name: 'Arlene Mccoy' },
  { name: 'Devon Webb' },
  { name: 'Tom Cook' },
  { name: 'Tanya Fox' },
  { name: 'Hellen Schmidt' }
]
const headers = [
  'Nombre',
  'Id de Dispositivo',
  'Contraseña',
  'Template',
  'Planta'
]
const columns = ['name', 'dId', 'password', 'templateName', 'plantName']
</script>
