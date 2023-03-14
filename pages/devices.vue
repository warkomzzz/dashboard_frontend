<template>
  <div>
    <section
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4 mb-4"
    >
      <h1>Agregar Dispositivos</h1>
      <div class="flex flex-wrap gap-2 mt-4">
        <div class="w-1/4">
          <label for="">Empresa</label>
          <BaseSelect :data="people" />
        </div>
        <div class="w-1/4">
          <label for="">Planta</label>
          <BaseSelect :data="people" />
        </div>
        <div class="w-1/4">
          <label for="">Template</label>
          <BaseSelect :data="people" />
        </div>
        <div class="w-1/4">
          <label for="">Template</label>
          <BaseSelect :data="people" />
        </div>
        <div class="w-1/4">
          <label for="">Template</label>
          <BaseSelect :data="people" />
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
          <BaseTable :data="devices" :headers="header" :columns="columns" />
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { IconPlus } from '@tabler/icons-vue'
import BaseTable from '@/components/BaseTable.vue'
import { useDevicesStore } from '@/store/devices'
const devices = useDevicesStore().devices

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
