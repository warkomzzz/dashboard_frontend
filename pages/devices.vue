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
          <BaseTable :data="useDevicesStore().devices" :headers="header" :columns="columns" />
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { IconPlus } from '@tabler/icons-vue'
import BaseTable from '~~/components/BaseTable.vue'
import { useDevicesStore } from '@/store/devices'
import { useTemplateStore } from '@/store/templates'
import { useClientsStore } from '@/store/clients'

definePageMeta({
  title: 'Dispositivos',
  description: 'Dispositivos page',
  middleware: ['authentication']
})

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
const header = [
  'Nombre',
  'Id de Dispositivo',
  'Contraseña',
  'Template',
  'Planta'
]
const columns = ['name', 'dId', 'password', 'templateName', 'plantName']
</script>
