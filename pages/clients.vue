<template>
  <div>
    <Card title="Lista de Clientes">
      <template #main>
        <div class="flex justify-end">
          <BaseButton>
            <template #name>
              <div class="flex items-center">
                <IconPlus class="w-5 h-5" />
                <span class="ml-2 text-xs">Nuevo cliente</span>
              </div>
            </template>
          </BaseButton>
        </div>
        <BaseTable :data="clients" :headers="header" :columns="columns" />
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconPlus } from '@tabler/icons-vue'
import BaseTable from '@/components/BaseTable.vue'
import { useClientsStore } from '@/store/clients'

definePageMeta({
  title: 'Clientes',
  description: 'Clientes page',
  middleware: ['authentication']
})

const clients = useClientsStore().clients

const header = ['Nombre', 'Direccion', 'Telefono']
const columns = ['name', 'address', 'cellphone']
</script>
